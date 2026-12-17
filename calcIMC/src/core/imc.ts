
/**
 * Calcula o Índice de Massa Corporal (IMC).
 *
 * Fórmula: peso / (altura * altura)
 *
 * @param weight Peso em quilogramas.
 * @param height Altura em metros.
 * @returns Resultado do IMC com duas casas decimais.
 */
export function calculateIMC(
    weight: number,
    height: number
): number {

    return Number((weight / height ** 2).toFixed(2));
}
