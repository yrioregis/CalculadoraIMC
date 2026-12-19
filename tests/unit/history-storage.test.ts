
// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";
import type { RegistroIMC } from "../../src/core/types";
import {
    salvarHistorico,
    carregarHistorico,
    removerHistoricoSalvo
} from "../../src/frontend/scripts/storage/history-storage";

describe("Persistência do histórico", () => {
    afterEach(() => {
        localStorage.clear();
        vi.restoreAllMocks();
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


    it("deve descartar o histórico quando o JSON estiver corrompido", () => {
        vi.spyOn(console, "error").mockImplementation(() => {});
        
        localStorage.setItem(
            "calculadora-imc-historico",
            "{ json inválido"
        );

        const historico = carregarHistorico();

        expect(historico).toEqual([]);
        expect(
            localStorage.getItem("calculadora-imc-historico")
        ).toBeNull();
    });

    it("deve descartar o histórico quando o conteúdo não for uma lista", () => {
        localStorage.setItem(
            "calculadora-imc-historico",
            JSON.stringify({ peso: 70 })
        );

        const historico = carregarHistorico();

        expect(historico).toEqual([]);
        expect(
            localStorage.getItem("calculadora-imc-historico")
        ).toBeNull();
    });


    it("deve descartar registros com estrutura inválida", () => {
        localStorage.setItem(
            "calculadora-imc-historico",
            JSON.stringify([
                {
                    id: "registro-1",
                    peso: -70,
                    altura: 1.75,
                    imc: 22.86,
                    classificacao: "Peso normal",
                    dataCalculo: "2026-12-19T10:00:00.000Z"
                }
            ])
        );

        expect(carregarHistorico()).toEqual([]);
        expect(
            localStorage.getItem("calculadora-imc-historico")
        ).toBeNull();
    });

    it("deve descartar registros com classificação desconhecida", () => {
        localStorage.setItem(
            "calculadora-imc-historico",
            JSON.stringify([
                {
                    id: "registro-1",
                    peso: 70,
                    altura: 1.75,
                    imc: 22.86,
                    classificacao: "Classificação inválida",
                    dataCalculo: "2026-12-19T10:00:00.000Z"
                }
            ])
        );

        expect(carregarHistorico()).toEqual([]);
    });


    it("deve retornar false quando ocorrer uma falha ao salvar", () => {
        const erro = new Error("Armazenamento indisponível");

        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw erro;
        });

        vi.spyOn(console, "error").mockImplementation(() => {});

        const resultado = salvarHistorico([]);

        expect(resultado).toBe(false);
    });

    
    it("deve retornar lista vazia quando ocorrer falha na leitura", () => {
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
            throw new Error("Armazenamento indisponível");
        });

        vi.spyOn(console, "error").mockImplementation(() => {});

        expect(carregarHistorico()).toEqual([]);
    });

    it("deve retornar false quando ocorrer falha na remoção", () => {
        vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
            throw new Error("Armazenamento indisponível");
        });

        vi.spyOn(console, "error").mockImplementation(() => {});

        expect(removerHistoricoSalvo()).toBe(false);
    });


});
