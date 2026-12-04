import { Page, Locator } from "@playwright/test";

export default class CommonPage
{
  private readonly inputUsername: Locator;
  private readonly inputPassword: Locator;
  private readonly botaoSubmit: Locator;

  constructor(private readonly page: Page)
  {
    this.inputUsername = page.locator('#username');
    this.inputPassword = page.locator('#password');
    this.botaoSubmit = page.locator('input[type="submit"]');
  }

  async preencherUsuario(usuario: string) {
    await this.inputUsername.fill(usuario);
  }

  async preencherSenha(senha: string) {
    await this.inputPassword.fill(senha);
  }

  async clicarSubmit() {
    await this.botaoSubmit.click();
  }

  async clicarMenu(texto: string) {
    await this.page.locator(`//a/span[contains(text(),"${texto}")]`).click();
  }

  // O login do Mantis tem duas telas: primeiro o usuário, depois a senha
  async realizarLogin(usuario: string, senha: string) {
    await this.preencherUsuario(usuario);
    await this.clicarSubmit();

    await this.preencherSenha(senha);
    await this.clicarSubmit();
  }
}