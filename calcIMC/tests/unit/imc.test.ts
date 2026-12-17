
import { describe, expect, it } from "vitest";
import { calculateIMC } from "../../src/core/imc";

describe("calculateIMC", () => {

    it("deve calcular o IMC corretamente", () => {
        const result = calculateIMC(70, 1.75);

        expect(result).toBe(22.86);
    });

    it("deve retornar o IMC com duas casas decimais", () => {
        const result = calculateIMC(80, 1.80);

        expect(result).toBe(24.69);
    });

    it("deve retornar um número", () => {
        const result = calculateIMC(70, 1.75);

        expect(typeof result).toBe("number");
    });

});
