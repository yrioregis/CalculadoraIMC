import { obterHistorico } from "../../../core/history";
import { formatarNumero } from "../utils/number";

/**
 * Renderiza os registros do histórico na tabela.
 */
export function atualizarHistorico(): void {
    const elementoHistorico = document.querySelector<HTMLTableSectionElement>(
        "#history-body"
    );

    const elementoContador = document.querySelector<HTMLElement>(
        "#history-count"
    );

    if (!elementoHistorico || !elementoContador) {
        throw new Error("Não foi possível localizar os elementos do histórico.");
    }

    const historico = obterHistorico();

    elementoContador.textContent =
        `${historico.length} ${historico.length === 1 ? "registro" : "registros"}`;

    // Limpa o conteúdo anterior da tabela.
    elementoHistorico.replaceChildren();

    if (historico.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 5;
        celula.className = "history-empty";
        celula.textContent = "Nenhum cálculo realizado.";

        linha.appendChild(celula);
        elementoHistorico.appendChild(linha);

        return;
    }

    historico.forEach((registro) => {
        const linha = document.createElement("tr");

        const data = document.createElement("td");
        const peso = document.createElement("td");
        const altura = document.createElement("td");
        const imc = document.createElement("td");
        const classificacao = document.createElement("td");

        data.textContent = registro.dataCalculo.toLocaleString("pt-BR");
        peso.textContent = `${formatarNumero(registro.peso)} kg`;
        altura.textContent = `${formatarNumero(registro.altura)} m`;
        imc.textContent = formatarNumero(registro.imc);
        classificacao.textContent = registro.classificacao;

        linha.append(
            data,
            peso,
            altura,
            imc,
            classificacao
        );

        elementoHistorico.appendChild(linha);
    });
}