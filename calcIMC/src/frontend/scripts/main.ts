
import { calcularIMC } from "../../core/imc";
import { classificarIMC } from "../../core/classification";
import { validarDadosIMC } from "../../core/validation";
import { adicionarRegistro } from "../../core/history";
import { obterHistorico, restaurarHistorico, limparHistorico } from "../../core/history";
import { carregarHistorico, salvarHistorico, removerHistoricoSalvo } from "./storage/history-storage";
import { mostrarResultado, mostrarErros, atualizarVisaoGeral, limparResultado } from "./ui/result";
import { atualizarHistorico } from "./ui/history";
import { converterEntradaNumerica } from "./utils/number";

// Recupera os elementos da interface.
const formulario = document.querySelector<HTMLFormElement>("form.form");
const campoPeso = document.querySelector<HTMLInputElement>("#input-teste-1");
const campoAltura = document.querySelector<HTMLInputElement>("#input-teste-2");
const elementoResultado = document.querySelector<HTMLElement>(".resultado");
const botaoLimparHistorico = document.querySelector<HTMLButtonElement>("#clear-history-button");

// Verifica se os elementos necessários existem.
if (!formulario || !campoPeso || !campoAltura || !elementoResultado) {
    throw new Error("Não foi possível localizar os elementos da calculadora.");
}

botaoLimparHistorico?.addEventListener("click", () => {
    const confirmar = window.confirm(
        "Tem certeza de que deseja excluir todo o histórico?"
    );

    if (!confirmar) {
        return;
    }

    limparHistorico();
    removerHistoricoSalvo();
    atualizarHistorico();
});

const historicoSalvo = carregarHistorico();
restaurarHistorico(historicoSalvo);
atualizarHistorico();

// Executa o cálculo quando o formulário é enviado.
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const peso = converterEntradaNumerica(campoPeso.value);
    const altura = converterEntradaNumerica(campoAltura.value);

    // Valida os dados antes de realizar o cálculo.
    const validacao = validarDadosIMC(peso, altura);

    if (!validacao.valido) {
        limparResultado();

        mostrarErros(elementoResultado, validacao.erros);

        // Identifica visualmente os campos inválidos.
        campoPeso.setAttribute(
            "aria-invalid",
            String(!Number.isFinite(peso) || peso <= 0)
        );

        campoAltura.setAttribute(
            "aria-invalid",
            String(!Number.isFinite(altura) || altura <= 0)
        );

        return;
    }

    // Remove a indicação de erro após uma validação bem-sucedida.
    campoPeso.removeAttribute("aria-invalid");
    campoAltura.removeAttribute("aria-invalid");

    const imc = calcularIMC(peso, altura);
    const classificacao = classificarIMC(imc);

    // Registra o cálculo no histórico.
    adicionarRegistro({ peso, altura, imc, classificacao });

    // Salva o histórico atualizado no localStorage.
    salvarHistorico(obterHistorico());

    // Atualiza o resultado da calculadora.
    mostrarResultado(elementoResultado, imc, classificacao);

    // Atualiza os indicadores da visão geral.
    atualizarVisaoGeral(imc, classificacao, peso, altura);

    // Atualiza a tabela de histórico.
    atualizarHistorico();
});

// Limpa os resultados quando o formulário é resetado.
formulario.addEventListener("reset", () => {
    limparResultado();
});

// Remove a indicação visual de erro quando o usuário altera o peso.
campoPeso.addEventListener("input", () => {
    campoPeso.removeAttribute("aria-invalid");
});

// Remove a indicação visual de erro quando o usuário altera a altura.
campoAltura.addEventListener("input", () => {
    campoAltura.removeAttribute("aria-invalid");
});
