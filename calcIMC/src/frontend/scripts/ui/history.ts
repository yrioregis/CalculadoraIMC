import { obterHistorico, excluirRegistro } from "../../../core/history";
import { formatarNumero } from "../utils/number";
import { salvarHistorico } from "../storage/history-storage";

/**
 * Renderiza os registros do histórico na tabela.
 */
export function atualizarHistorico(): void {
    const elementoHistorico = document.querySelector<HTMLTableSectionElement>("#history-body");
    const elementoContador = document.querySelector<HTMLElement>("#history-count");

    if (!elementoHistorico || !elementoContador) {
        throw new Error("Não foi possível localizar os elementos do histórico.");
    }

    elementoHistorico.onclick = (evento) => {
        const alvo = evento.target;

        if (!(alvo instanceof HTMLButtonElement)) {
            return;
        }

        if (!alvo.classList.contains("history-delete-button")) {
            return;
        }

        const id = alvo.dataset.id;

        if (!id) {
            return;
        }

        excluirRegistro(id);
        salvarHistorico(obterHistorico());
        atualizarHistorico();
    };

    const historico = obterHistorico();

    elementoContador.textContent = `${historico.length} ${historico.length === 1 ? "registro" : "registros"}`;

    // Limpa o conteúdo anterior da tabela.
    elementoHistorico.replaceChildren();

    if (historico.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 6;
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
        const acoes = document.createElement("td");
        const botaoExcluir = document.createElement("button");

        botaoExcluir.type = "button";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.className = "history-delete-button";
        botaoExcluir.dataset.id = registro.id;
        botaoExcluir.setAttribute(
            "aria-label",
            `Excluir registro de ${formatarNumero(registro.imc)} de IMC`
        );

        acoes.appendChild(botaoExcluir);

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
            classificacao,
            acoes
        );

        elementoHistorico.appendChild(linha);
    });
}