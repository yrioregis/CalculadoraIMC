
import type { RegistroIMC } from "../../../core/types";

const CHAVE_HISTORICO = "calculadora-imc-historico";

/**
 * Salva os registros do histórico no armazenamento local.
 */
export function salvarHistorico(registros: RegistroIMC[]): void {
    const dados = JSON.stringify(registros);

    localStorage.setItem(CHAVE_HISTORICO, dados);
}

/**
 * Recupera os registros armazenados localmente.
 */
export function carregarHistorico(): RegistroIMC[] {
    const dados = localStorage.getItem(CHAVE_HISTORICO);

    if (!dados) {
        return [];
    }

    const registros: RegistroIMC[] = JSON.parse(dados);

    return registros.map((registro) => ({
        ...registro,
        dataCalculo: new Date(registro.dataCalculo)
    }));
}

/**
 * Remove os registros armazenados localmente.
 */
export function removerHistoricoSalvo(): void {
    localStorage.removeItem(CHAVE_HISTORICO);
}
