
// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { adicionarRegistro, limparHistorico, obterHistorico } from "../../src/core/history";
import { atualizarHistorico } from "../../src/frontend/scripts/ui/history";

describe("atualizarHistorico", () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <span id="history-count"></span>
            <table>
                <tbody id="history-body"></tbody>
            </table>
        `;
    });

    afterEach(() => {
        limparHistorico();
        localStorage.clear();
        document.body.innerHTML = "";
    });

    it("deve exibir mensagem quando o histórico estiver vazio", () => {
        atualizarHistorico();

        expect(
            document.querySelector("#history-count")?.textContent
        ).toBe("0 registros");

        expect(
            document.querySelector("#history-body")?.textContent
        ).toContain("Nenhum cálculo realizado.");
    });

    it("deve renderizar os registros e atualizar o contador", () => {
        adicionarRegistro({
            peso: 70,
            altura: 1.75,
            imc: 22.857142857,
            classificacao: "Peso normal"
        });

        atualizarHistorico();

        const contador = document.querySelector("#history-count");
        const linhas = document.querySelectorAll("#history-body tr");

        expect(contador?.textContent).toBe("1 registro");
        expect(linhas).toHaveLength(1);
        expect(linhas[0].textContent).toContain("70,00 kg");
        expect(linhas[0].textContent).toContain("1,75 m");
        expect(linhas[0].textContent).toContain("22,86");
        expect(linhas[0].textContent).toContain("Peso normal");
    });

    it("deve exibir o registro mais recente primeiro", () => {
        adicionarRegistro({
            peso: 70,
            altura: 1.75,
            imc: 22.857142857,
            classificacao: "Peso normal"
        });

        adicionarRegistro({
            peso: 85,
            altura: 1.70,
            imc: 29.411764706,
            classificacao: "Sobrepeso"
        });

        atualizarHistorico();

        const linhas = document.querySelectorAll("#history-body tr");

        expect(linhas).toHaveLength(2);
        expect(linhas[0].textContent).toContain("85,00 kg");
        expect(linhas[1].textContent).toContain("70,00 kg");
    });

    it("deve lançar erro quando os elementos do histórico não existirem", () => {
        document.body.innerHTML = "";

        expect(() => atualizarHistorico()).toThrow(
            "Não foi possível localizar os elementos do histórico."
        );
    });

    it("deve excluir o registro selecionado e atualizar a persistência", () => {
        adicionarRegistro({
            peso: 70,
            altura: 1.75,
            imc: 22.857142857,
            classificacao: "Peso normal"
        });

        adicionarRegistro({
            peso: 85,
            altura: 1.70,
            imc: 29.411764706,
            classificacao: "Sobrepeso"
        });

        const historicoAntes = obterHistorico();
        const idParaExcluir = historicoAntes[0].id;

        atualizarHistorico();

        const botaoExcluir = document.querySelector<HTMLButtonElement>(
            `.history-delete-button[data-id="${idParaExcluir}"]`
        );

        expect(botaoExcluir).not.toBeNull();

        botaoExcluir?.click();

        const historicoDepois = obterHistorico();

        expect(historicoDepois).toHaveLength(1);
        expect(historicoDepois[0].id).not.toBe(idParaExcluir);

        expect(
            document.querySelector("#history-count")?.textContent
        ).toBe("1 registro");

        expect(
            document.querySelectorAll("#history-body tr")
        ).toHaveLength(1);

        const historicoSalvo = JSON.parse(
            localStorage.getItem("calculadora-imc-historico") ?? "[]"
        );

        expect(historicoSalvo).toHaveLength(1);
        expect(historicoSalvo[0].id).not.toBe(idParaExcluir);
    });

});
