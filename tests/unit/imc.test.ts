
import { describe, expect, it } from "vitest";
import { calcularIMC } from "../../src/core/imc";

describe("calcularIMC", () => {

    it("deve calcular o IMC corretamente", () => {
        expect(calcularIMC(70, 1.75)).toBeCloseTo(22.857142857, 8);
    });

    it("deve calcular o IMC para diferentes pesos e alturas", () => {
        expect(calcularIMC(80, 1.80)).toBeCloseTo(24.691358025, 8);
    });

    it("deve retornar um número", () => {
        const result = calcularIMC(70, 1.75);

        expect(typeof result).toBe("number");
    });

    it("não deve arredondar o resultado antes de retorná-lo", () => {
        expect(calcularIMC(70, 1.75)).not.toBe(22.86);
    });

});
