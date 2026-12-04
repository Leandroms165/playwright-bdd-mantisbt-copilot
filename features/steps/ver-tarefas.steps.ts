import { test, createBdd } from 'playwright-bdd';
import VerTarefasPage from '../../pages/verTarefasPage';

const { Given, When, Then } = createBdd(test);

Then('a lista exibe o identificador {string} com o resumo {string}', async ({ page }, identificador: string, resumo: string) => {
  const verTarefasPage = new VerTarefasPage(page);

  await verTarefasPage.verificarTarefaNaLista(identificador, resumo);
});

Then('o painel de filtros mostra {int} tarefas por página e ordenação {string}', async ({ page }, quantidade: number, ordenacao: string) => {
  const verTarefasPage = new VerTarefasPage(page);

  await verTarefasPage.verificarConfiguracaoPadrao(quantidade, ordenacao);
});

When('pesquiso a lista de tarefas pelo texto {string}', async ({ page }, texto: string) => {
  const verTarefasPage = new VerTarefasPage(page);

  await verTarefasPage.pesquisarTarefas(texto);
});

Then('o contador da listagem informa {string}', async ({ page }, contador: string) => {
  const verTarefasPage = new VerTarefasPage(page);

  await verTarefasPage.verificarContadorResultados(contador);
});

Then('não há tarefas na tabela de resultados', async ({ page }) => {
  const verTarefasPage = new VerTarefasPage(page);

  await verTarefasPage.verificarListaSemResultados();
});
