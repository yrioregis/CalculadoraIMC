// @vitest-environment jsdom

import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi
} from "vitest";

describe("Limpeza completa do histórico", () => {
    beforeEach(() => {
        localStorage.clear();

        document.body.innerHTML = `
            <main>
                <form class="form">
                    <input id="input-teste-1" />
                    <input id="input-teste-2" />
                    <button type="submit">Calcular</button>
                    <button type="reset">Limpar campos</button>
                </form>

                <div class="resultado"></div>

                <button id="clear-history-button">
                    Limpar histórico
                </button>

                <span id="history-count"></span>

                <table>
                    <tbody id="history-body"></tbody>
                </table>
            </main>
        `;
    });

    afterEach(() => {
        vi.restoreAllMocks();
        vi.resetModules();
        localStorage.clear();
        document.body.innerHTML = "";
    });

    it("não deve limpar o histórico quando o usuário cancelar", async () => {
        localStorage.setItem(
            "calculadora-imc-historico",
            JSON.stringify([
                {
                    id: "registro-1",
                    peso: 70,
                    altura: 1.75,
                    imc: 22.86,
                    classificacao: "Peso normal",
                    dataCalculo: new Date().toISOString()
                }
            ])
        );

        vi.spyOn(window, "confirm").mockReturnValue(false);

        await import("../../src/frontend/scripts/main");

        const botaoLimpar = document.querySelector<HTMLButtonElement>(
            "#clear-history-button"
        );

        botaoLimpar?.click();

        expect(window.confirm).toHaveBeenCalledOnce();

        expect(
            JSON.parse(
                localStorage.getItem("calculadora-imc-historico") ?? "[]"
            )
        ).toHaveLength(1);

        expect(
            document.querySelector("#history-count")?.textContent
        ).toBe("1 registro");
    });

    it("deve limpar todo o histórico quando o usuário confirmar", async () => {
        localStorage.setItem(
            "calculadora-imc-historico",
            JSON.stringify([
                {
                    id: "registro-1",
                    peso: 70,
                    altura: 1.75,
                    imc: 22.86,
                    classificacao: "Peso normal",
                    dataCalculo: new Date().toISOString()
                },
                {
                    id: "registro-2",
                    peso: 85,
                    altura: 1.70,
                    imc: 29.41,
                    classificacao: "Sobrepeso",
                    dataCalculo: new Date().toISOString()
                }
            ])
        );

        vi.spyOn(window, "confirm").mockReturnValue(true);

        await import("../../src/frontend/scripts/main");

        const botaoLimpar = document.querySelector<HTMLButtonElement>(
            "#clear-history-button"
        );

        botaoLimpar?.click();

        expect(window.confirm).toHaveBeenCalledOnce();

        expect(localStorage.getItem("calculadora-imc-historico")).toBeNull();

        expect(
            document.querySelector("#history-count")?.textContent
        ).toBe("0 registros");

        expect(
            document.querySelector("#history-body")?.textContent
        ).toContain("Nenhum cálculo realizado.");
    });
});