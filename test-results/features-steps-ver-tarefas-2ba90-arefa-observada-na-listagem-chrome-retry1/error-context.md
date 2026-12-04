# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\steps\ver-tarefas.feature.spec.js >> Visualização de tarefas no MantisBT >> [FP-01] Exibir a tarefa observada na listagem
- Location: .features-gen\features\steps\ver-tarefas.feature.spec.js:11:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('table').last().getByRole('row').filter({ has: getByRole('link', { name: '0000001', exact: true }) })
Expected substring: "Erro no login"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByRole('table').last().getByRole('row').filter({ has: getByRole('link', { name: '0000001', exact: true }) }) with timeout 5000ms
  - waiting for getByRole('table').last().getByRole('row').filter({ has: getByRole('link', { name: '0000001', exact: true }) })

```

```yaml
- link "MantisBT":
  - /url: /my_view_page.php
- list:
  - listitem:
    - link " Criar Tarefa":
      - /url: bug_report_page.php
    - link " Convidar Usuários":
      - /url: manage_user_create_page.php
  - listitem:
    - link "PROJETO TESTE ":
      - /url: "#"
  - listitem:
    - link " administrator ":
      - /url: "#"
- list:
  - listitem:
    - link " Minha Visão":
      - /url: /my_view_page.php
  - listitem:
    - link " Ver Tarefas":
      - /url: /view_all_bug_page.php
  - listitem:
    - link " Criar Tarefa":
      - /url: /bug_report_page.php
  - listitem:
    - link " Registro de Mudanças":
      - /url: /changelog_page.php
  - listitem:
    - link " Planejamento":
      - /url: /roadmap_page.php
  - listitem:
    - link " Resumo":
      - /url: /summary_page.php
  - listitem:
    - link " Gerenciar":
      - /url: /manage_overview_page.php
- text: 
- list:
  - listitem:
    - text: 
    - link "administrator":
      - /url: /account_page.php
    - text: administrador
- 'textbox "Tarefa #"'
- text: 
- heading " Filtros" [level=4]
- link "":
  - /url: "#"
- link "":
  - /url: "#"
- link " Redefinir":
  - /url: view_all_set.php?type=0
- link " Salvar":
  - /url: query_store_page.php
- table:
  - rowgroup:
    - row "Relator Atribuído a Monitorado Por Nota Por Prioridade Gravidade Visibilidade Mostrar Tarefas \"Pegajosas\"":
      - cell "Relator":
        - link "Relator":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Atribuído a":
        - link "Atribuído a":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Monitorado Por":
        - link "Monitorado Por":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Nota Por":
        - link "Nota Por":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Prioridade":
        - link "Prioridade":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Gravidade":
        - link "Gravidade":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Visibilidade":
        - link "Visibilidade":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Mostrar Tarefas \"Pegajosas\"":
        - link "Mostrar Tarefas \"Pegajosas\"":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
    - row "qualquer qualquer qualquer qualquer qualquer qualquer qualquer Sim":
      - cell "qualquer"
      - cell "qualquer"
      - cell "qualquer"
      - cell "qualquer"
      - cell "qualquer"
      - cell "qualquer"
      - cell "qualquer"
      - cell "Sim"
    - row "Categoria Ocultar Status Estado Resolução Usar Filtros de Data Filtrar por Data da Última Atualização":
      - cell "Categoria":
        - link "Categoria":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Ocultar Status":
        - link "Ocultar Status":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Estado":
        - link "Estado":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Resolução":
        - link "Resolução":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Usar Filtros de Data":
        - link "Usar Filtros de Data":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Filtrar por Data da Última Atualização":
        - link "Filtrar por Data da Última Atualização":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
    - row "qualquer fechado (e acima) qualquer qualquer Não Não":
      - cell "qualquer"
      - cell "fechado (e acima)"
      - cell "qualquer"
      - cell "qualquer"
      - cell "Não"
      - cell "Não"
    - row "Perfil Plataforma SO Versão SO Relações Marcadores":
      - cell "Perfil":
        - link "Perfil":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Plataforma":
        - link "Plataforma":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "SO":
        - link "SO":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Versão SO":
        - link "Versão SO":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Relações":
        - link "Relações":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Marcadores":
        - link "Marcadores":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
    - row "qualquer qualquer qualquer qualquer qualquer":
      - cell "qualquer"
      - cell "qualquer"
      - cell "qualquer"
      - cell "qualquer"
      - cell "qualquer"
      - cell
    - row
    - row "Exibir 50 Ordenar por Atualizado Descendente Tipo de correspondência Todas as condições Ressaltar alteração (horas) 6":
      - cell "Exibir":
        - link "Exibir":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "50"
      - cell "Ordenar por":
        - link "Ordenar por":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Atualizado Descendente"
      - cell "Tipo de correspondência":
        - link "Tipo de correspondência":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "Todas as condições"
      - cell "Ressaltar alteração (horas)":
        - link "Ressaltar alteração (horas)":
          - /url: /view_filters_page.php?for_screen=1&static=1&view_type=simple
      - cell "6"
- textbox "Procurar": consulta-sem-resultados-qa-789xyz
- button "Aplicar Filtro"
- heading " Visualizando Tarefas 0 - 0 / 0" [level=4]
- link "Imprimir Tarefas":
  - /url: print_all_bug_page.php
- link "Exportar para Arquivo CSV":
  - /url: csv_export.php
- link "Exportação para Excel":
  - /url: excel_xml_export.php
- link "Resumo":
  - /url: view_all_set.php?summary=1&temporary=y
- table:
  - rowgroup:
    - row "P Núm   Categoria Gravidade Estado Atualizado  Resumo":
      - columnheader
      - columnheader
      - columnheader "P":
        - link "P":
          - /url: view_all_set.php?sort_add=priority&dir_add=ASC&type=2
      - columnheader "Núm":
        - link "Núm":
          - /url: view_all_set.php?sort_add=id&dir_add=ASC&type=2
      - columnheader ""
      - columnheader ""
      - columnheader "Categoria":
        - link "Categoria":
          - /url: view_all_set.php?sort_add=category_id&dir_add=ASC&type=2
      - columnheader "Gravidade":
        - link "Gravidade":
          - /url: view_all_set.php?sort_add=severity&dir_add=ASC&type=2
      - columnheader "Estado":
        - link "Estado":
          - /url: view_all_set.php?sort_add=status&dir_add=ASC&type=2
      - columnheader "Atualizado ":
        - link "Atualizado":
          - /url: view_all_set.php?sort_add=last_updated&dir_add=ASC&type=2
        - text: 
      - columnheader "Resumo":
        - link "Resumo":
          - /url: view_all_set.php?sort_add=summary&dir_add=ASC&type=2
  - rowgroup
- strong:
  - text: Powered by
  - link "MantisBT":
    - /url: https://www.mantisbt.org
- text: Copyright © 2000 - 2026 MantisBT Team Contato
- link "administrator":
  - /url: mailto:webmaster@example.com
- text: para assistência
- 'link "Powered by Mantis Bug Tracker: a free and open source web based bug tracking system."':
  - /url: https://www.mantisbt.org
  - 'img "Powered by Mantis Bug Tracker: a free and open source web based bug tracking system."'
- link "":
  - /url: "#"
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
> 20 |     await expect(linhaTarefa).toContainText(resumo);
     |                               ^ Error: expect(locator).toContainText(expected) failed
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
  38 |     await expect(this.tituloResultados).toContainText(contador);
  39 |   }
  40 | 
  41 |   async verificarListaSemResultados() {
  42 |     await expect(this.tabelaResultados.getByRole('row')).toHaveCount(1);
  43 |   }
  44 | }
  45 | 
```