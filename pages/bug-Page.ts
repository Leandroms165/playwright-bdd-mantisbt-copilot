import { Page, Locator, expect } from "@playwright/test";

export default class BugPage
{
  private readonly campoResumo: Locator;
  private readonly campoDescricao: Locator;
  private readonly botaoCriar: Locator;
  private readonly categoria: Locator;

  constructor(private readonly page: Page)
  {
    this.campoResumo = page.getByRole('textbox', { name: 'Resumo' });
    this.campoDescricao = page.getByRole('textbox', { name: 'Descrição' });
    this.botaoCriar = page.getByRole('button', { name: 'Criar Nova Tarefa' });
    this.categoria = page.locator('#category_id');
  }

  async selecionarCategoria(opcao: string) {
    await this.categoria.selectOption({ label: opcao });
  }

  // Confere se o projeto desejado já é o projeto ativo no topo da tela
  async selecionarProjeto(nome: string) {
    await expect(this.page.getByText(nome).first()).toBeVisible();
  }

  async preencherResumo(resumo: string) {
    await this.campoResumo.fill(resumo);
  }

  async preencherDescricao(descricao: string) {
    await this.campoDescricao.fill(descricao);
  }

  // Clica em enviar, inclusive com campos vazios
  async enviarFormularioCriacao() {
    await this.botaoCriar.click();
  }

  // Sucesso: o Mantis abre a página do bug (view.php?id=NN)
  async verificarCriacaoComSucesso() {
    await expect(this.page).toHaveURL(/view\.php\?id=\d+/);
  }

  // Impedida: não saiu do formulário para a página do bug
  async verificarCriacaoImpedida() {
    await expect(this.page).not.toHaveURL(/view\.php\?id=\d+/);
  }

  async verificarResumoObrigatorio() {
    await this.esperarCampoVazioInvalido(this.campoResumo);
  }

  async verificarDescricaoObrigatoria() {
    await this.esperarCampoVazioInvalido(this.campoDescricao);
  }

  async verificarResumoEDescricaoObrigatorios() {
    await this.esperarCampoVazioInvalido(this.campoResumo);
    await this.esperarCampoVazioInvalido(this.campoDescricao);
  }

  // Confere o status na página de detalhes do bug (campo "Estado")
  async verificarBugNaListaComStatus(status: string) {
    await expect(this.page.locator('td.bug-status')).toContainText(status);
  }

  // Usa a validação nativa do navegador (atributo required) para saber
  // se o campo está vazio e marcado como obrigatório
  private async esperarCampoVazioInvalido(campo: Locator) {
    await expect
      .poll(() =>
        campo.evaluate(
          (el) => (el as HTMLInputElement | HTMLTextAreaElement).validity.valueMissing
        )
      )
      .toBe(true);
  }
}