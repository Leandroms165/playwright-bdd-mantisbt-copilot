// Generated from: features\steps\bug-creation.feature
import { test } from "playwright-bdd";

test.describe('Criação de bug no MantisBT', () => {

  test.beforeEach('Contexto', async ({ Given, And, page }, testInfo) => { if (testInfo.error) return;
    await Given('que o usuário realizou login', null, { page }); 
    await And('acessa o MantisBT', null, { page }); 
  });
  
  test('[FP-01] Criar um bug com todos os campos obrigatórios preenchidos', { tag: ['@spec_id:FEAT-001', '@rf_id:RF-CA1', '@test_id:TC-001', '@smoke'] }, async ({ When, Then, And, page }) => { 
    await When('clico no menu "Criar Tarefa"', null, { page }); 
    await And('seleciona a categoria "[Todos os Projetos] General"', null, { page }); 
    await And('informo o resumo "Erro no login"', null, { page }); 
    await And('informo a descrição "O usuário não consegue acessar o sistema com credenciais válidas."', null, { page }); 
    await And('envio o formulário de criação do bug', null, { page }); 
    await Then('o bug deve ser criado com sucesso', null, { page }); 
    await And('o bug deve aparecer na lista com status "novo"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\steps\\bug-creation.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":13,"tags":["@spec_id:FEAT-001","@rf_id:RF-CA1","@test_id:TC-001","@smoke"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que o usuário realizou login","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E acessa o MantisBT","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"Quando clico no menu \"Criar Tarefa\"","stepMatchArguments":[{"group":{"start":14,"value":"\"Criar Tarefa\"","children":[{"start":15,"value":"Criar Tarefa","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"E seleciona a categoria \"[Todos os Projetos] General\"","stepMatchArguments":[{"group":{"start":22,"value":"\"[Todos os Projetos] General\"","children":[{"start":23,"value":"[Todos os Projetos] General","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"E informo o resumo \"Erro no login\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Erro no login\"","children":[{"start":18,"value":"Erro no login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"E informo a descrição \"O usuário não consegue acessar o sistema com credenciais válidas.\"","stepMatchArguments":[{"group":{"start":20,"value":"\"O usuário não consegue acessar o sistema com credenciais válidas.\"","children":[{"start":21,"value":"O usuário não consegue acessar o sistema com credenciais válidas.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"E envio o formulário de criação do bug","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Então o bug deve ser criado com sucesso","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"E o bug deve aparecer na lista com status \"novo\"","stepMatchArguments":[{"group":{"start":40,"value":"\"novo\"","children":[{"start":41,"value":"novo","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end