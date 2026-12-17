
import { describe, expect, it } from "vitest";
import { converterEntradaNumerica } from "../../src/frontend/scripts/utils/number";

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
