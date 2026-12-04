---
description: Gera um arquivo .feature em Gherkin (pt) para uma regra de negócio
agent: agent
---
Você é QA sênior. Com base na regra de negócio que eu informar, crie um arquivo
`.feature` em `features/`.

Siga as regras de [instruções do repositório](../copilot-instructions.md).

Entregue, nesta ordem:
1. Cenário [FP] (caminho feliz)
2. Cenários [FE] (campos obrigatórios, permissões, dados inválidos)
3. Ao menos um cenário [FA] ou de borda
4. Tags de rastreabilidade em todos os cenários, com IDs placeholder
   (por exemplo `@spec_id:FEAT-000`) para eu preencher

Não escreva steps de código nesta etapa. Ao final, liste em 3 linhas as
suposições que você fez.