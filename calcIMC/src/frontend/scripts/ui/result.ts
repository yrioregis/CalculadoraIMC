import { ClassificacaoIMC } from "../../../core/classification";

/**
 * Exibe o resultado do cálculo na interface.
 */
export function mostrarResultado(
    elemento: HTMLElement,
    imc: number,
    classificacao: ClassificacaoIMC
): void {
    elemento.textContent =
        `Seu IMC é ${imc.toFixed(2)} — ${classificacao}`;
}

/**
 * Exibe os erros encontrados durante a validação.
 */
export function mostrarErros(
    elemento: HTMLElement,
    erros: string[]
): void {
    elemento.textContent = erros.join(" ");
}
