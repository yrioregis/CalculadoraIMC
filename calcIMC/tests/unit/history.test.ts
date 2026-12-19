import { afterEach, describe, expect, it } from "vitest";
import {
    adicionarRegistro,
    obterHistorico,
    limparHistorico,
    restaurarHistorico
} from "../../src/core/history";

describe("Histórico de IMC", () => {
    afterEach(() => {
        limparHistorico();
    });

    it("deve registrar um novo cálculo", () => {
        const registro = adicionarRegistro({
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal"
        });

        expect(registro.id).toBeTruthy();
        expect(registro.peso).toBe(70);
        expect(registro.altura).toBe(1.75);
        expect(registro.classificacao).toBe("Peso normal");
        expect(registro.dataCalculo).toBeInstanceOf(Date);
    });

    it("deve retornar os registros cadastrados", () => {
        adicionarRegistro({
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal"
        });

        const historico = obterHistorico();

        expect(historico).toHaveLength(1);
    });

    it("deve gerar identificadores diferentes para cada registro", () => {
        const primeiro = adicionarRegistro({
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal"
        });

        const segundo = adicionarRegistro({
            peso: 85,
            altura: 1.70,
            imc: 29.41,
            classificacao: "Sobrepeso"
        });

        expect(primeiro.id).not.toBe(segundo.id);
    });

    it("deve colocar o registro mais recente primeiro", () => {
        adicionarRegistro({
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal"
        });

        adicionarRegistro({
            peso: 85,
            altura: 1.70,
            imc: 29.41,
            classificacao: "Sobrepeso"
        });

        const historico = obterHistorico();

        expect(historico[0].peso).toBe(85);
        expect(historico[1].peso).toBe(70);
    });

    it("deve retornar uma cópia dos registros", () => {
        adicionarRegistro({
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal"
        });

        const historico = obterHistorico();

        historico[0].peso = 100;

        expect(obterHistorico()[0].peso).toBe(70);
    });

    it("deve limpar todos os registros", () => {
        adicionarRegistro({
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal"
        });

        limparHistorico();

        expect(obterHistorico()).toHaveLength(0);
    });


    it("deve restaurar registros no histórico em memória", () => {
        const registros = [
            {
                id: "registro-1",
                peso: 70,
                altura: 1.75,
                imc: 22.86,
                classificacao: "Peso normal" as const,
                dataCalculo: new Date("2026-12-19T10:00:00")
            }
        ];

        restaurarHistorico(registros);

        expect(obterHistorico()).toHaveLength(1);
        expect(obterHistorico()[0].id).toBe("registro-1");
        expect(obterHistorico()[0].peso).toBe(70);
    });

});