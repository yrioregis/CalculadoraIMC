
import { describe, expect, it } from "vitest";
import { classificarIMC } from "../../src/core/classification";

describe("classificarIMC", () => {

    it("deve classificar abaixo do peso", () => {
        expect(classificarIMC(18.49)).toBe("Abaixo do peso");
    });

    it("deve classificar peso normal", () => {
        expect(classificarIMC(22.86)).toBe("Peso normal");
    });

    it("deve classificar sobrepeso", () => {
        expect(classificarIMC(27)).toBe("Sobrepeso");
    });

    it("deve classificar obesidade grau I", () => {
        expect(classificarIMC(32)).toBe("Obesidade grau I");
    });

    it("deve classificar obesidade grau II", () => {
        expect(classificarIMC(37)).toBe("Obesidade grau II");
    });

    it("deve classificar obesidade grau III", () => {
        expect(classificarIMC(42)).toBe("Obesidade grau III");
    });

    it("deve rejeitar IMC inválido", () => {
        expect(() => classificarIMC(0)).toThrow("IMC inválido.");
    });

});
