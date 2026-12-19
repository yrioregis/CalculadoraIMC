import type { RegistroIMC } from "./types";

/**
 * Armazena os registros de IMC durante a execução da aplicação.
 */
const historico: RegistroIMC[] = [];

/**
 * Registra um novo cálculo de IMC.
 *
 * Gera um identificador único e registra a data e hora
 * em que o cálculo foi realizado.
 */
export function adicionarRegistro(
    dados: Omit<RegistroIMC, "id" | "dataCalculo">
): RegistroIMC {
    const registro: RegistroIMC = {
        id: crypto.randomUUID(),
        ...dados,
        dataCalculo: new Date()
    };

    historico.unshift(registro);

    return registro;
}

/**
 * Retorna os registros do histórico.
 *
 * Retorna uma cópia para evitar alterações externas
 * diretamente na estrutura interna.
 */
export function obterHistorico(): RegistroIMC[] {
    return historico.map((registro) => ({
        ...registro,
        dataCalculo: new Date(registro.dataCalculo)
    }));
}

/**
 * Remove todos os registros armazenados no histórico.
 */
export function limparHistorico(): void {
    historico.length = 0;
}


/**
 * Substitui os registros atuais pelos registros recuperados.
 *
 * Utilizada para restaurar o histórico persistido.
 */
export function restaurarHistorico(registros: RegistroIMC[]): void {
    historico.splice(0, historico.length, ...registros);
}


export function excluirRegistro(id: string): void {
    const indice = historico.findIndex(
        (registro) => registro.id === id
    );

    if (indice !== -1) {
        historico.splice(indice, 1);
    }
}