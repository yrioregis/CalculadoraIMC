
import { describe, expect, it } from "vitest";
import { classificarIMC } from "../../src/core/classification";

describe("classificarIMC - valores de fronteira", () => {
    it.each([
        [18.49, "Abaixo do peso"],
        [18.50, "Peso normal"],
        [24.99, "Peso normal"],
        [25.00, "Sobrepeso"],
        [29.99, "Sobrepeso"],
        [30.00, "Obesidade grau I"],
        [34.99, "Obesidade grau I"],
        [35.00, "Obesidade grau II"],
        [39.99, "Obesidade grau II"],
        [40.00, "Obesidade grau III"]
    ])("deve classificar IMC %s corretamente", (imc, classificacao) => {
        expect(classificarIMC(imc)).toBe(classificacao);
    });
});

describe("classificarIMC - valores inválidos", () => {
    it.each([0, -1, NaN, Infinity, -Infinity])(
        "deve rejeitar o IMC inválido %s",
        (imc) => {
            expect(() => classificarIMC(imc)).toThrow("IMC inválido.");
        }
    );
});
