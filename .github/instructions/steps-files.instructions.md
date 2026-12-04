---
applyTo: "features/steps/**/*.ts"
---
- Use `createBdd(test)` importando `test` de `fixtures/`.
- Cada step chama no máximo um método de Page Object ou do API client.
- Prefira expressões com `{string}` e `{int}` em vez de regex.
- Setup e teardown de dados via `mantisApiClient`, nunca pela interface.