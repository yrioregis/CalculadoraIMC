
// @vitest-environment jsdom

import { afterEach, describe, expect, it } from "vitest";
import type { RegistroIMC } from "../../src/core/types";
import {
    salvarHistorico,
    carregarHistorico,
    removerHistoricoSalvo
} from "../../src/frontend/scripts/storage/history-storage";

describe("Persistência do histórico", () => {
    afterEach(() => {
        localStorage.clear();
    });

    it("deve retornar uma lista vazia quando não houver histórico salvo", () => {
        const historico = carregarHistorico();

        expect(historico).toEqual([]);
    });

    it("deve salvar os registros no localStorage", () => {
        const registro: RegistroIMC = {
            id: "registro-1",
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal",
            dataCalculo: new Date("2026-12-19T10:00:00")
        };

        salvarHistorico([registro]);

        expect(localStorage.getItem("calculadora-imc-historico")).not.toBeNull();
    });

    it("deve recuperar os registros salvos", () => {
        const registro: RegistroIMC = {
            id: "registro-1",
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal",
            dataCalculo: new Date("2026-12-19T10:00:00")
        };

        salvarHistorico([registro]);

        const historico = carregarHistorico();

        expect(historico).toHaveLength(1);
        expect(historico[0].peso).toBe(70);
        expect(historico[0].altura).toBe(1.75);
        expect(historico[0].classificacao).toBe("Peso normal");
    });

    it("deve restaurar a data como um objeto Date", () => {
        const registro: RegistroIMC = {
            id: "registro-1",
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal",
            dataCalculo: new Date("2026-12-19T10:00:00")
        };

        salvarHistorico([registro]);

        const historico = carregarHistorico();

        expect(historico[0].dataCalculo).toBeInstanceOf(Date);
        expect(historico[0].dataCalculo.toISOString()).toBe(
            registro.dataCalculo.toISOString()
        );
    });

    it("deve remover o histórico salvo", () => {
        const registro: RegistroIMC = {
            id: "registro-1",
            peso: 70,
            altura: 1.75,
            imc: 22.86,
            classificacao: "Peso normal",
            dataCalculo: new Date()
        };

        salvarHistorico([registro]);
        removerHistoricoSalvo();

        expect(carregarHistorico()).toEqual([]);
    });
});
