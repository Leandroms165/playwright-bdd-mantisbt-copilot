import { Page, Locator, expect } from '@playwright/test';

export default class VerTarefasPage {
  private readonly tabelaResultados: Locator;
  private readonly campoPesquisa: Locator;
  private readonly botaoAplicarFiltro: Locator;
  private readonly tituloResultados: Locator;

  constructor(private readonly page: Page) {
    this.tabelaResultados = page.getByRole('table').last();
    this.campoPesquisa = page.getByRole('textbox', { name: 'Procurar' });
    this.botaoAplicarFiltro = page.getByRole('button', { name: 'Aplicar Filtro' });
    this.tituloResultados = page.getByRole('heading', { name: /Visualizando Tarefas/ });
  }

  async verificarTarefaNaLista(identificador: string, resumo: string) {
    const linkTarefa = this.page.getByRole('link', { name: identificador, exact: true });
    const linhaTarefa = this.tabelaResultados.getByRole('row').filter({ has: linkTarefa });

    await expect(linhaTarefa).toContainText(resumo);
  }

  async verificarConfiguracaoPadrao(quantidade: number, ordenacao: string) {
    await expect(
      this.page.getByRole('cell', { name: String(quantidade), exact: true })
    ).toBeVisible();
    await expect(
      this.page.getByRole('cell', { name: ordenacao, exact: true })
    ).toBeVisible();
  }

  async pesquisarTarefas(texto: string) {
    await this.campoPesquisa.fill(texto);
    await this.botaoAplicarFiltro.click();
  }

  async verificarContadorResultados(contador: string) {
    await expect(this.tituloResultados).toContainText(contador);
  }

  async verificarListaSemResultados() {
    await expect(this.tabelaResultados.getByRole('row')).toHaveCount(1);
  }
}
