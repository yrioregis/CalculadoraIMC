import type { ClassificacaoIMC } from "../../../core/classification";
import { formatarNumero } from "../utils/number";

/**
 * Exibe o resultado do cálculo na interface.
 */
export function mostrarResultado(
    elemento: HTMLElement,
    imc: number,
    classificacao: ClassificacaoIMC
): void {
    elemento.textContent =
    `Seu IMC é ${formatarNumero(imc)} — ${classificacao}`;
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

    elementoIMC.textContent = formatarNumero(imc);
    elementoClassificacao.textContent = classificacao;

    // Remove a classificação visual anterior.
    elementoClassificacao.classList.remove(
        "status-pending",
        "status-underweight",
        "status-normal",
        "status-overweight",
        "status-obesity"
    );

    // Aplica a classe correspondente à classificação atual.
    const classesClassificacao: Record<ClassificacaoIMC, string> = {
        "Abaixo do peso": "status-underweight",
        "Peso normal": "status-normal",
        "Sobrepeso": "status-overweight",
        "Obesidade grau I": "status-obesity",
        "Obesidade grau II": "status-obesity",
        "Obesidade grau III": "status-obesity"
    };

    elementoClassificacao.classList.add(classesClassificacao[classificacao]);

    // Atualiza o destaque da faixa correspondente ao IMC.
    const faixasIMC = document.querySelectorAll<HTMLElement>(".scale-item");

    faixasIMC.forEach((faixa) => {
        faixa.classList.remove("scale-active");
    });

    const indiceFaixa = [
        "Abaixo do peso",
        "Peso normal",
        "Sobrepeso",
        "Obesidade grau I",
        "Obesidade grau II",
        "Obesidade grau III"
    ].indexOf(classificacao);

    // Os três graus de obesidade compartilham a última faixa visual.
    const indiceVisual = Math.min(indiceFaixa, 4);

    faixasIMC[indiceVisual]?.classList.add("scale-active");

    elementoPeso.textContent = `${formatarNumero(peso)} kg`;
    elementoAltura.textContent = `${formatarNumero(altura)} m`;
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
    elementoClassificacao.classList.remove(
        "status-underweight",
        "status-normal",
        "status-overweight",
        "status-obesity"
    );
    elementoClassificacao.classList.add("status-pending");
    elementoPeso.textContent = "-- kg";
    elementoAltura.textContent = "-- m";
    elementoResultado.textContent = "";

    // Remove o destaque das faixas ao limpar os resultados.
    document.querySelectorAll<HTMLElement>(".scale-item").forEach((faixa) => {
        faixa.classList.remove("scale-active");
    });
    
}