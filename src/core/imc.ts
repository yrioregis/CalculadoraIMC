
/**
 * Calcula o Índice de Massa Corporal.
 *
 * Mantém a precisão completa do cálculo.
 *
 * @param peso Peso informado em quilogramas.
 * @param altura Altura informada em metros.
 * @returns Resultado do IMC sem arredondamento.
 */
export function calcularIMC(peso: number, altura: number): number {
    return peso / altura ** 2;
}
