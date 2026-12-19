
/**
 * Converte uma entrada numérica para number.
 *
 * Aceita vírgula ou ponto como separador decimal.
 * Retorna NaN quando o conteúdo está vazio ou é inválido.
 *
 * Exemplos:
 * "70,5"  -> 70.5
 * "70.5"  -> 70.5
 * ""      -> NaN
 * "abc"   -> NaN
 */
export function converterEntradaNumerica(valor: string): number {
    const valorNormalizado = valor.trim().replace(",", ".");

    if (valorNormalizado === "") {
        return NaN;
    }

    return Number(valorNormalizado);
}

/**
 * Formata um número utilizando duas casas decimais.
 * Utiliza o padrão brasileiro de separação decimal.
 */
export function formatarNumero(valor: number): string {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}