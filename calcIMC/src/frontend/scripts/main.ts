
import { calcularIMC } from "../../core/imc";
import { classificarIMC } from "../../core/classification";
import { validarDadosIMC } from "../../core/validation";
import { mostrarResultado, mostrarErros } from "./ui/result";

// Recupera os elementos da interface.
const formulario = document.querySelector<HTMLFormElement>("form.form");
const campoPeso = document.querySelector<HTMLInputElement>("#input-teste-1");
const campoAltura = document.querySelector<HTMLInputElement>("#input-teste-2");
const elementoResultado = document.querySelector<HTMLElement>(".resultado");

// Verifica se os elementos necessários existem.
if (!formulario || !campoPeso || !campoAltura || !elementoResultado) {
    throw new Error("Não foi possível localizar os elementos da calculadora.");
}

// Executa o cálculo quando o formulário é enviado.
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const peso = Number(campoPeso.value);

    // Permite que a altura seja informada com vírgula ou ponto decimal.
    const altura = Number(campoAltura.value.trim().replace(",", "."));

    // Valida os dados antes de realizar o cálculo.
    const validacao = validarDadosIMC(peso, altura);

    if (!validacao.valido) {
        mostrarErros(elementoResultado, validacao.erros);
        return;
    }

    // Calcula e classifica o IMC.
    const imc = calcularIMC(peso, altura);
    const classificacao = classificarIMC(imc);

    // Apresenta o resultado.
    mostrarResultado(elementoResultado, imc, classificacao);
});
