
import type { RegistroIMC } from "../../../core/types";

const CHAVE_HISTORICO = "calculadora-imc-historico";

/**
 * Salva os registros do histórico no armazenamento local.
 */

export function salvarHistorico(registros: RegistroIMC[]): boolean {
    try {
        const dados = JSON.stringify(registros);

        localStorage.setItem(CHAVE_HISTORICO, dados);

        return true;
    } catch (erro) {
        console.error("Não foi possível salvar o histórico:", erro);

        return false;
    }
}



function registroValido(registro: unknown): registro is RegistroIMC {
    if (typeof registro !== "object" || registro === null) {
        return false;
    }

    const dados = registro as Record<string, unknown>;

    const classificacoes = [
        "Abaixo do peso",
        "Peso normal",
        "Sobrepeso",
        "Obesidade grau I",
        "Obesidade grau II",
        "Obesidade grau III"
    ];

    return (
        typeof dados.id === "string" &&
        dados.id.trim().length > 0 &&
        typeof dados.peso === "number" &&
        Number.isFinite(dados.peso) &&
        dados.peso > 0 &&
        typeof dados.altura === "number" &&
        Number.isFinite(dados.altura) &&
        dados.altura > 0 &&
        typeof dados.imc === "number" &&
        Number.isFinite(dados.imc) &&
        dados.imc > 0 &&
        classificacoes.includes(dados.classificacao as string) &&
        typeof dados.dataCalculo === "string" &&
        !Number.isNaN(Date.parse(dados.dataCalculo))
    );
}

function descartarHistoricoInvalido(): void {
    try {
        localStorage.removeItem(CHAVE_HISTORICO);
    } catch (erro) {
        console.error("Não foi possível remover o histórico inválido:", erro);
    }
}

/**
 * Recupera os registros armazenados localmente.
 */

export function carregarHistorico(): RegistroIMC[] {

    try {
        const dados = localStorage.getItem(CHAVE_HISTORICO);

        if (!dados) {
            return [];
        }

        const registros: unknown = JSON.parse(dados);

        if (!Array.isArray(registros)) {
            descartarHistoricoInvalido();
            return [];
        }

        if (!registros.every(registroValido)) {
            descartarHistoricoInvalido();
            return [];
        }

        return registros.map((registro) => ({
            ...registro,
            dataCalculo: new Date(registro.dataCalculo)
        }));

    } catch (erro) {
        console.error("Não foi possível carregar o histórico:", erro);
        descartarHistoricoInvalido();
        return [];
    }
}


/**
 * Remove os registros armazenados localmente.
 */

export function removerHistoricoSalvo(): boolean {
    try {
        localStorage.removeItem(CHAVE_HISTORICO);
        return true;
    } catch (erro) {
        console.error("Não foi possível remover o histórico:", erro);
        return false;
    }
}