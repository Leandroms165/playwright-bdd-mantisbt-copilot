import { test, createBdd } from 'playwright-bdd';
import BugPage from '../../pages/bug-Page';

const { Given, When, Then } = createBdd(test);

Given('seleciono o projeto {string}', async ({ page }, arg: string) => {
  const bugPage = new BugPage(page);

  await bugPage.selecionarProjeto(arg);
});

Given('seleciona a categoria {string}', async ({ page }, arg: string) => {
  const bugPage = new BugPage(page);

  await bugPage.selecionarCategoria(arg);
});

Given('informo o resumo {string}', async ({ page }, arg: string) => {
  const bugPage = new BugPage(page);

  await bugPage.preencherResumo(arg);
});

Given('informo a descrição {string}', async ({ page }, arg: string) => {
  const bugPage = new BugPage(page);

  await bugPage.preencherDescricao(arg);
});

When('envio o formulário de criação do bug', async ({ page }) => {
  const bugPage = new BugPage(page);

  await bugPage.enviarFormularioCriacao();
});

Then('o bug deve ser criado com sucesso', async ({ page }) => {
  const bugPage = new BugPage(page);

  await bugPage.verificarCriacaoComSucesso();
});

Then('o bug deve aparecer na lista com status {string}', async ({ page }, arg: string) => {
  const bugPage = new BugPage(page);

  await bugPage.verificarBugNaListaComStatus(arg);
});

Then('a criação do bug deve ser impedida', async ({ page }) => {
  const bugPage = new BugPage(page);

  await bugPage.verificarCriacaoImpedida();
});

Then('o resumo deve ser indicado como obrigatório', async ({ page }) => {
  const bugPage = new BugPage(page);

  await bugPage.verificarResumoObrigatorio();
});

Then('a descrição deve ser indicada como obrigatória', async ({ page }) => {
  const bugPage = new BugPage(page);

  await bugPage.verificarDescricaoObrigatoria();
});

Then('resumo e descrição devem ser indicados como obrigatórios', async ({ page }) => {
  const bugPage = new BugPage(page);

  await bugPage.verificarResumoEDescricaoObrigatorios();
});