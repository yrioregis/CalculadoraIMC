calc-imc/
│
├── src/
│   ├── frontend/
│   │   ├── index.html
│   │   ├── styles/
│   │   │   └── style.css
│   │   └── scripts/
│   │       ├── main.ts
│   │       └── ui/
│   │           └── result.ts
│   │
│   └── core/
│       ├── bmi.ts
│       ├── classification.ts
│       └── validation.ts
│
├── tests/
│   └── unit/
│       ├── bmi.test.ts
│       ├── classification.test.ts
│       └── validation.test.ts
│
├── dist/
│
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── .gitignore
└── README.md


PASSO A PASSO

1. Etapa 1 — Preparação do ambiente
   - Analisar o repositório atual.
   - Verificar Node.js e npm.
   - Verificar Git.
   - Identificar os arquivos existentes.
2. Etapa 2 — Configuração do projeto
   - Criar package.json.
   - Configurar TypeScript.
   - Configurar compilação.
   - Configurar scripts npm.
3. Etapa 3 — Organização dos módulos
   - Separar frontend e core.
   - Criar o motor de cálculo.
   - Criar classificação.
   - Criar validações.
4. Etapa 4 — Interface
   - Melhorar formulário.
   - Criar apresentação do resultado.
   - Implementar feedback visual.
   - Tratar erros de entrada.
5. Etapa 5 — Testes
   - Configurar Vitest.
   - Criar testes unitários.
   - Testar limites de classificação.
   - Validar cenários negativos.
6. Etapa 6 — Finalização
   - Revisar arquitetura.
   - Executar build.
   - Validar execução.
   - Atualizar README.