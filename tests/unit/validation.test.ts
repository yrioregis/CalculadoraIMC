
import { describe, expect, it } from "vitest";
import { validarDadosIMC } from "../../src/core/validation";

describe("validarDadosIMC", () => {
    it("deve aceitar peso e altura válidos", () => {
        const resultado = validarDadosIMC(70, 1.75);

        expect(resultado.valido).toBe(true);
        expect(resultado.erros).toHaveLength(0);
    });

    it("deve rejeitar peso igual a zero", () => {
        const resultado = validarDadosIMC(0, 1.75);

        expect(resultado.valido).toBe(false);
        expect(resultado.erros).toContain(
            "Informe um peso válido, maior que zero."
        );
    });

    it("deve rejeitar altura igual a zero", () => {
        const resultado = validarDadosIMC(70, 0);

        expect(resultado.valido).toBe(false);
        expect(resultado.erros).toContain(
            "Informe uma altura válida, maior que zero."
        );
    });

    it("deve rejeitar valores negativos", () => {
        const resultado = validarDadosIMC(-70, -1.75);

        expect(resultado.valido).toBe(false);
        expect(resultado.erros).toHaveLength(2);
    });

    it("deve rejeitar valores não numéricos ou infinitos", () => {
        const resultado = validarDadosIMC(NaN, Infinity);

        expect(resultado.valido).toBe(false);
        expect(resultado.erros).toHaveLength(2);
    });

    it("deve rejeitar campos vazios representados por NaN", () => {
        const resultado = validarDadosIMC(NaN, NaN);

        expect(resultado.valido).toBe(false);
        expect(resultado.erros).toHaveLength(2);
    });
});
