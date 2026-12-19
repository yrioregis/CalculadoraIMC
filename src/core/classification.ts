
/**
 * Representa as classificações possíveis do IMC para adultos.
 */
export type ClassificacaoIMC =
    | "Abaixo do peso"
    | "Peso normal"
    | "Sobrepeso"
    | "Obesidade grau I"
    | "Obesidade grau II"
    | "Obesidade grau III";

/**
 * Classifica o IMC de acordo com as faixas de referência para adultos.
 *
 * @param imc Resultado do Índice de Massa Corporal.
 * @returns Classificação correspondente ao IMC.
 */
export function classificarIMC(imc: number): ClassificacaoIMC {
    if (!Number.isFinite(imc) || imc <= 0) {
        throw new Error("IMC inválido.");
    }

    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    if (imc < 35) return "Obesidade grau I";
    if (imc < 40) return "Obesidade grau II";

    return "Obesidade grau III";
}
