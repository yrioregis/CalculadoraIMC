# Calculadora de IMC

Aplicação web para cálculo do Índice de Massa Corporal (IMC), com classificação do resultado e gerenciamento do histórico de cálculos.

O projeto foi desenvolvido com TypeScript, Vite e Vitest, priorizando organização, separação de responsabilidades, validação de dados e testes automatizados.

## Funcionalidades

- **Cálculo de IMC:** calcula o índice com base no peso e na altura informados.
- **Classificação do resultado:** identifica a faixa correspondente ao IMC calculado.
- **Visão geral:** apresenta o IMC, a classificação, o peso e a altura utilizados.
- **Referência visual:** destaca a faixa correspondente na escala de classificação.
- **Histórico de cálculos:** armazena e apresenta os cálculos realizados.
- **Persistência local:** mantém o histórico no navegador utilizando `localStorage`.
- **Exclusão de registros:** permite remover individualmente um cálculo.
- **Limpeza do histórico:** permite excluir todos os registros mediante confirmação.
- **Validação de dados:** impede cálculos com valores inválidos ou menores ou iguais a zero.
- **Interface responsiva:** adapta a apresentação para diferentes tamanhos de tela.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| TypeScript | Tipagem estática e organização da aplicação |
| HTML5 | Estrutura da interface |
| CSS3 | Estilização e responsividade |
| Vite | Servidor de desenvolvimento e build |
| Vitest | Testes automatizados |
| jsdom | Simulação do ambiente DOM nos testes |

## Estrutura do projeto

```text
CalculadoraIMC/
├── src/
│   ├── core/
│   │   ├── classification.ts
│   │   ├── history.ts
│   │   ├── imc.ts
│   │   ├── types.ts
│   │   └── validation.ts
│   │
│   └── frontend/
│       ├── index.html
│       ├── scripts/
│       │   ├── main.ts
│       │   ├── storage/
│       │   │   └── history-storage.ts
│       │   ├── ui/
│       │   │   ├── history.ts
│       │   │   └── result.ts
│       │   └── utils/
│       │       └── number.ts
│       └── styles/
│           └── style.css
│
├── tests/
│   └── unit/
│       ├── classification.test.ts
│       ├── history-storage.test.ts
│       ├── history-ui.test.ts
│       ├── history.test.ts
│       ├── imc.test.ts
│       ├── main.test.ts
│       ├── number.test.ts
│       └── validation.test.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── README.md
```

### Organização da arquitetura

**Core (`src/core`)**

Concentra as regras de negócio, sem depender diretamente da interface:

- `imc.ts`: cálculo do IMC.
- `classification.ts`: classificação do resultado.
- `validation.ts`: validação dos dados informados.
- `history.ts`: gerenciamento dos registros.
- `types.ts`: definição das interfaces e tipos utilizados.

**Frontend (`src/frontend`)**

Responsável pela apresentação e interação com o usuário:

- `main.ts`: inicialização e integração dos módulos.
- `ui/`: atualização dos resultados e do histórico na interface.
- `storage/`: persistência dos registros no navegador.
- `utils/`: funções auxiliares, como conversão e formatação numérica.
- `styles/`: estilos e responsividade.

**Tests (`tests/unit`)**

Contém os testes automatizados das regras de negócio, utilitários, persistência, interface e integração da aplicação.

## Pré-requisitos

Antes de executar o projeto, instale:

- [Node.js](https://nodejs.org/)
- npm (instalado junto com o Node.js)
- Git (opcional, para clonar o repositório)

## Como executar a aplicação

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd CalculadoraIMC
```

### 2. Instalar as dependências

```bash
npm install
```

O comando utiliza o `package-lock.json` para instalar as dependências nas versões registradas no projeto.

### 3. Iniciar o ambiente de desenvolvimento

```bash
npm run dev
```

O Vite disponibilizará um endereço local no terminal, geralmente:

```text
http://localhost:5173
```

Acesse o endereço no navegador para utilizar a aplicação.

## Testes automatizados

O projeto utiliza Vitest para execução dos testes.

**Executar todos os testes uma única vez:**

```bash
npm run test:run
```

**Executar os testes em modo interativo:**

```bash
npm test
```

Os testes cobrem, entre outros pontos:

- Cálculo e classificação do IMC.
- Validação dos valores de entrada.
- Conversão e formatação numérica.
- Gerenciamento e exclusão do histórico.
- Persistência e recuperação dos registros.
- Tratamento de dados corrompidos no armazenamento.
- Integração dos eventos da interface.

## Build de produção

Para validar a compilação TypeScript e gerar os arquivos otimizados da aplicação:

```bash
npm run build
```

Os arquivos de produção serão gerados no diretório:

```text
dist/
```

Para visualizar a versão de produção localmente:

```bash
npm run preview
```

## Persistência dos dados

O histórico é armazenado no `localStorage` do navegador, utilizando a chave:

```text
calculadora-imc-historico
```

Isso permite recuperar os registros quando a aplicação é aberta novamente no mesmo navegador.

Os dados permanecem vinculados ao armazenamento local do navegador e não são enviados para um servidor.

## Classificação do IMC

A aplicação utiliza as seguintes faixas de classificação:

| IMC | Classificação |
|---|---|
| Abaixo de 18,5 | Abaixo do peso |
| 18,5 a 24,9 | Peso normal |
| 25,0 a 29,9 | Sobrepeso |
| 30,0 a 34,9 | Obesidade grau I |
| 35,0 a 39,9 | Obesidade grau II |
| 40,0 ou mais | Obesidade grau III |

*Observação: o IMC é um indicador geral e não substitui uma avaliação individual realizada por um profissional de saúde.*

## Objetivo do projeto

Este projeto também tem como objetivo aplicar boas práticas de desenvolvimento de software, incluindo:

- Separação de responsabilidades.
- Organização modular do código.
- Tipagem estática com TypeScript.
- Validação de entradas.
- Persistência e tratamento de dados.
- Testes automatizados.
- Evolução incremental da aplicação.

---

**Calculadora de IMC** — Projeto desenvolvido para praticar arquitetura, desenvolvimento frontend e qualidade de software.