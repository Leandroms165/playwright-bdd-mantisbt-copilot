# Arquivo de Regras globais 

# Projeto MantisBT QA — Playwright + playwright-bdd

## Stack
- Playwright + TypeScript + playwright-bdd (Gherkin em português, `# language: pt`)
- Page Objects em `pages/`, API client em `clients/`, fixtures em `fixtures/`

## Regras obrigatórias
- Nunca edite nem sugira alterações em `.features-gen/` (pasta gerada).
- Steps devem ser finos: a lógica fica nos Page Objects e no API client.
- Reutilize métodos existentes de `pages/` e `clients/`. Nunca invente seletores;
  se faltar um método, diga qual precisa ser criado no Page Object.
- Não use `waitForTimeout`. Use asserções com auto-wait (`expect(...)`).
- Não coloque credenciais no código; use `config/env.ts`.
- Idioma dos `.feature`: português, sem misturar com inglês.

## Cobertura de cenários
Toda feature deve ter: caminho feliz, fluxo de erro (validações, permissões)
e ao menos um caso de borda.

## Rastreabilidade
Todo cenário precisa das tags `@spec_id:`, `@rf_id:`, `@test_id:` e uma de
classificação (`@smoke`, `@regression` ou `@e2e`).