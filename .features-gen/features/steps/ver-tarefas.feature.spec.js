// Generated from: features\steps\ver-tarefas.feature
import { test } from "playwright-bdd";

test.describe('Visualização de tarefas no MantisBT', () => {

  test.beforeEach('Contexto', async ({ Given, And, page }, testInfo) => { if (testInfo.error) return;
    await Given('que o usuário realizou login', null, { page }); 
    await And('clico no menu "Ver Tarefas"', null, { page }); 
  });
  
  test('[FP-01] Exibir a tarefa observada na listagem', { tag: ['@spec_id:FEAT-003', '@rf_id:RF-CA3', '@test_id:TC-006', '@smoke'] }, async ({ Then, page }) => { 
    await Then('a lista exibe o identificador "0000001" com o resumo "Erro no login"', null, { page }); 
  });

  test('[FA-01] Mostrar a ordenação e a quantidade padrão por página', { tag: ['@spec_id:FEAT-003', '@rf_id:RF-CA3', '@test_id:TC-007', '@regression'] }, async ({ Then, page }) => { 
    await Then('o painel de filtros mostra 50 tarefas por página e ordenação "Atualizado Descendente"', null, { page }); 
  });

  test('[FE-01] Exibir listagem vazia para uma pesquisa sem correspondências', { tag: ['@spec_id:FEAT-003', '@rf_id:RF-CA3', '@test_id:TC-008', '@regression'] }, async ({ When, Then, And, page }) => { 
    await When('pesquiso a lista de tarefas pelo texto "consulta-sem-resultados-qa-789xyz"', null, { page }); 
    await Then('o contador da listagem informa "0 - 0 / 0"', null, { page }); 
    await And('não há tarefas na tabela de resultados', null, { page }); 
  });

  test('[FA-02] Indicar o intervalo quando há uma única tarefa', { tag: ['@spec_id:FEAT-003', '@rf_id:RF-CA3', '@test_id:TC-009', '@regression'] }, async ({ Then, page }) => { 
    await Then('o contador da listagem informa "1 - 1 / 1"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\steps\\ver-tarefas.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":13,"tags":["@spec_id:FEAT-003","@rf_id:RF-CA3","@test_id:TC-006","@smoke"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que o usuário realizou login","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E clico no menu \"Ver Tarefas\"","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Ver Tarefas\"","children":[{"start":15,"value":"Ver Tarefas","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Então a lista exibe o identificador \"0000001\" com o resumo \"Erro no login\"","stepMatchArguments":[{"group":{"start":30,"value":"\"0000001\"","children":[{"start":31,"value":"0000001","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":53,"value":"\"Erro no login\"","children":[{"start":54,"value":"Erro no login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":15,"pickleLine":17,"tags":["@spec_id:FEAT-003","@rf_id:RF-CA3","@test_id:TC-007","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que o usuário realizou login","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E clico no menu \"Ver Tarefas\"","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Ver Tarefas\"","children":[{"start":15,"value":"Ver Tarefas","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Então o painel de filtros mostra 50 tarefas por página e ordenação \"Atualizado Descendente\"","stepMatchArguments":[{"group":{"start":27,"value":"50"},"parameterTypeName":"int"},{"group":{"start":61,"value":"\"Atualizado Descendente\"","children":[{"start":62,"value":"Atualizado Descendente","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":19,"pickleLine":21,"tags":["@spec_id:FEAT-003","@rf_id:RF-CA3","@test_id:TC-008","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que o usuário realizou login","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E clico no menu \"Ver Tarefas\"","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Ver Tarefas\"","children":[{"start":15,"value":"Ver Tarefas","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"Quando pesquiso a lista de tarefas pelo texto \"consulta-sem-resultados-qa-789xyz\"","stepMatchArguments":[{"group":{"start":39,"value":"\"consulta-sem-resultados-qa-789xyz\"","children":[{"start":40,"value":"consulta-sem-resultados-qa-789xyz","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Então o contador da listagem informa \"0 - 0 / 0\"","stepMatchArguments":[{"group":{"start":31,"value":"\"0 - 0 / 0\"","children":[{"start":32,"value":"0 - 0 / 0","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"E não há tarefas na tabela de resultados","stepMatchArguments":[]}]},
  {"pwTestLine":25,"pickleLine":27,"tags":["@spec_id:FEAT-003","@rf_id:RF-CA3","@test_id:TC-009","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que o usuário realizou login","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E clico no menu \"Ver Tarefas\"","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Ver Tarefas\"","children":[{"start":15,"value":"Ver Tarefas","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Então o contador da listagem informa \"1 - 1 / 1\"","stepMatchArguments":[{"group":{"start":31,"value":"\"1 - 1 / 1\"","children":[{"start":32,"value":"1 - 1 / 1","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end