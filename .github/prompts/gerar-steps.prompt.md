---
description: Gera step definitions para o .feature aberto, reaproveitando Page Objects
agent: agent
---
Gere o arquivo de steps para o `.feature` que está aberto no editor, em
`features/steps/`.

Contexto a reutilizar:
- [BugPage](../../pages/bug-Page.ts)
- [mantisApiClient](../../clients/mantisApiClient.ts)
- [fixture](../../fixtures/bug.fixture.ts)

Regras:
- Não crie seletores novos. Se faltar método no Page Object, liste os métodos
  ausentes no final e use `// TODO` no step.
- Não rode comandos nem tente corrigir testes; apenas gere o arquivo.