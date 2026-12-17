import type { ClassificacaoIMC } from "../../../core/classification";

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

/**
 * Atualiza os indicadores da seção Visão geral.
 */
export function atualizarVisaoGeral(
    imc: number,
    classificacao: ClassificacaoIMC,
    peso: number,
    altura: number
): void {
    const elementoIMC = document.querySelector<HTMLElement>("#overview-imc");
    const elementoClassificacao = document.querySelector<HTMLElement>("#overview-classificacao");
    const elementoPeso = document.querySelector<HTMLElement>("#overview-peso");
    const elementoAltura = document.querySelector<HTMLElement>("#overview-altura");

    if (!elementoIMC || !elementoClassificacao || !elementoPeso || !elementoAltura) {
        throw new Error("Não foi possível localizar os indicadores da visão geral.");
    }

    elementoIMC.textContent = imc.toFixed(2);
    elementoClassificacao.textContent = classificacao;
    elementoPeso.textContent = `${peso.toFixed(2)} kg`;
    elementoAltura.textContent = `${altura.toFixed(2)} m`;
}

/**
 * Limpa os resultados exibidos na interface.
 */
export function limparResultado(): void {
    const elementoIMC = document.querySelector<HTMLElement>("#overview-imc");
    const elementoClassificacao = document.querySelector<HTMLElement>("#overview-classificacao");
    const elementoPeso = document.querySelector<HTMLElement>("#overview-peso");
    const elementoAltura = document.querySelector<HTMLElement>("#overview-altura");
    const elementoResultado = document.querySelector<HTMLElement>(".resultado");

    if (!elementoIMC || !elementoClassificacao || !elementoPeso ||
        !elementoAltura || !elementoResultado) {
        throw new Error("Não foi possível localizar os elementos para limpar os resultados.");
    }

    elementoIMC.textContent = "--";
    elementoClassificacao.textContent = "Aguardando cálculo";
    elementoPeso.textContent = "-- kg";
    elementoAltura.textContent = "-- m";
    elementoResultado.textContent = "";
}