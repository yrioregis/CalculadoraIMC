
import { describe, expect, it } from "vitest";
import { converterEntradaNumerica, formatarNumero } from "../../src/frontend/scripts/utils/number";


describe("converterEntradaNumerica", () => {
    it.each([
        ["70", 70],
        ["70.5", 70.5],
        ["70,5", 70.5],
        [" 70,5 ", 70.5],
        ["1.75", 1.75]
    ])("deve converter %s corretamente", (entrada, esperado) => {
        expect(converterEntradaNumerica(entrada)).toBe(esperado);
    });

    it.each([
        "",
        " ",
        "abc",
        "70,5,2",
        "1..75"
    ])("deve retornar NaN para a entrada inválida %s", (entrada) => {
        expect(converterEntradaNumerica(entrada)).toBeNaN();
    });
});

describe("formatarNumero", () => {
    it("deve formatar números com duas casas decimais", () => {
        expect(formatarNumero(22.85714)).toBe("22,86");
    });

    it("deve manter duas casas decimais em números inteiros", () => {
        expect(formatarNumero(70)).toBe("70,00");
    });

    it("deve utilizar vírgula como separador decimal", () => {
        expect(formatarNumero(1.5)).toBe("1,50");
    });
});