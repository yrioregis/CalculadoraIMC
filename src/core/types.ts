import type { ClassificacaoIMC } from "./classification";

/**
 * Representa um registro individual de cálculo do IMC.
 */
export interface RegistroIMC {
    id: string;
    peso: number;
    altura: number;
    imc: number;
    classificacao: ClassificacaoIMC;
    dataCalculo: Date;
}