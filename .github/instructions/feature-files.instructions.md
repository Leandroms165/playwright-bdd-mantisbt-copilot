# Regras somente para features

# Regras para steps

---
applyTo: "features/**/*.feature"
---

- Comece com `# language: pt`.
- Um cenário testa uma única regra de negócio.
- Nomeie cenários com prefixo: [FP-XX] fluxo principal, [FE-XX] fluxo de erro,
  [FA-XX] fluxo alternativo.
- Use "Esquema do Cenário" com Exemplos quando só os dados mudarem.
- Escreva no nível do negócio (o quê), nunca de interface (cliques, seletores).
- Reaproveite steps