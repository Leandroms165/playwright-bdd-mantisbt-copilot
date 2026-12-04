import { test, createBdd } from 'playwright-bdd';
import CommonPage from '../../pages/commonPage';
import { ENV } from '../../config/env';

const { Given, When } = createBdd(test);

Given('que o usuário realizou login', async ({ page }) => {
  const commonPage = new CommonPage(page);
  const { username, password } = ENV.USERS.administrator;

  await page.goto(ENV.BASE_URL);
  await commonPage.realizarLogin(username, password);
});

Given('acessa o MantisBT', async ({ page }) => {
  await page.goto(ENV.BASE_URL);
});

When('clico no menu {string}', async ({ page }, arg: string) => {
  const commonPage = new CommonPage(page);

  await commonPage.clicarMenu(arg);
});