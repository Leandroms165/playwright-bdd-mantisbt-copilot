# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\steps\ver-tarefas.feature.spec.js >> Visualização de tarefas no MantisBT >> [FA-02] Indicar o intervalo quando há uma única tarefa
- Location: .features-gen\features\steps\ver-tarefas.feature.spec.js:25:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('heading', { name: /Visualizando Tarefas/ })
Timeout: 5000ms
- Expected substring  - 1
+ Received string     + 3

- 1 - 1 / 1
+
+ 		
+ 		Visualizando Tarefas		 0 - 0 / 0	

Call log:
  - Expect "toContainText" getByRole('heading', { name: /Visualizando Tarefas/ }) with timeout 5000ms
  - waiting for getByRole('heading', { name: /Visualizando Tarefas/ })
    14 × locator resolved to <h4 class="widget-title lighter">…</h4>
       - unexpected value "
		
		Visualizando Tarefas		 0 - 0 / 0	"

```

```yaml
- heading " Visualizando Tarefas 0 - 0 / 0" [level=4]
```

# Test source

```ts
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | 
  3  | export default class VerTarefasPage {
  4  |   private readonly tabelaResultados: Locator;
  5  |   private readonly campoPesquisa: Locator;
  6  |   private readonly botaoAplicarFiltro: Locator;
  7  |   private readonly tituloResultados: Locator;
  8  | 
  9  |   constructor(private readonly page: Page) {
  10 |     this.tabelaResultados = page.getByRole('table').last();
  11 |     this.campoPesquisa = page.getByRole('textbox', { name: 'Procurar' });
  12 |     this.botaoAplicarFiltro = page.getByRole('button', { name: 'Aplicar Filtro' });
  13 |     this.tituloResultados = page.getByRole('heading', { name: /Visualizando Tarefas/ });
  14 |   }
  15 | 
  16 |   async verificarTarefaNaLista(identificador: string, resumo: string) {
  17 |     const linkTarefa = this.page.getByRole('link', { name: identificador, exact: true });
  18 |     const linhaTarefa = this.tabelaResultados.getByRole('row').filter({ has: linkTarefa });
  19 | 
  20 |     await expect(linhaTarefa).toContainText(resumo);
  21 |   }
  22 | 
  23 |   async verificarConfiguracaoPadrao(quantidade: number, ordenacao: string) {
  24 |     await expect(
  25 |       this.page.getByRole('cell', { name: String(quantidade), exact: true })
  26 |     ).toBeVisible();
  27 |     await expect(
  28 |       this.page.getByRole('cell', { name: ordenacao, exact: true })
  29 |     ).toBeVisible();
  30 |   }
  31 | 
  32 |   async pesquisarTarefas(texto: string) {
  33 |     await this.campoPesquisa.fill(texto);
  34 |     await this.botaoAplicarFiltro.click();
  35 |   }
  36 | 
  37 |   async verificarContadorResultados(contador: string) {
> 38 |     await expect(this.tituloResultados).toContainText(contador);
     |                                         ^ Error: expect(locator).toContainText(expected) failed
  39 |   }
  40 | 
  41 |   async verificarListaSemResultados() {
  42 |     await expect(this.tabelaResultados.getByRole('row')).toHaveCount(1);
  43 |   }
  44 | }
  45 | 
```