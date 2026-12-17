
export interface ResultadoValidacao {
    valido: boolean;
    erros: string[];
}

/**
 * Valida os dados necessários para calcular o IMC.
 *
 * @param peso Peso informado em quilogramas.
 * @param altura Altura informada em metros.
 * @returns Resultado da validação e lista de erros encontrados.
 */
export function validarDadosIMC(
    peso: number,
    altura: number
): ResultadoValidacao {
    const erros: string[] = [];

    if (!Number.isFinite(peso) || peso <= 0) {
        erros.push("O peso deve ser um número maior que zero.");
    }

    if (!Number.isFinite(altura) || altura <= 0) {
        erros.push("A altura deve ser um número maior que zero.");
    }

    return {
        valido: erros.length === 0,
        erros
    };
}
