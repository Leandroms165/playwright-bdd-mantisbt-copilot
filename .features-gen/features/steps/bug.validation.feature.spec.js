// Generated from: features\steps\bug.validation.feature
import { test } from "playwright-bdd";

test.describe('Validar os campos obrigatórios na criação de bug', () => {

  test.beforeEach('Contexto', async ({ Given, And, page }, testInfo) => { if (testInfo.error) return;
    await Given('que o usuário realizou login', null, { page }); 
    await And('seleciono o projeto "PROJETO TESTE"', null, { page }); 
    await And('clico no menu "Criar Tarefa"', null, { page }); 
  });
  
  test('[FP-01] Criar um bug com resumo e descrição preenchidos', { tag: ['@spec_id:FEAT-002', '@rf_id:RF-CA2', '@test_id:TC-002', '@smoke'] }, async ({ When, Then, And, page }) => { 
    await When('informo o resumo "Erro no login"', null, { page }); 
    await And('informo a descrição "O usuário não consegue acessar o sistema com credenciais válidas."', null, { page }); 
    await And('envio o formulário de criação do bug', null, { page }); 
    await Then('o bug deve ser criado com sucesso', null, { page }); 
  });

  test('[FE-01] Impedir a criação quando o resumo está em branco', { tag: ['@spec_id:FEAT-002', '@rf_id:RF-CA2', '@test_id:TC-003', '@regression'] }, async ({ When, Then, And, page }) => { 
    await When('informo a descrição "O usuário não consegue acessar o sistema com credenciais válidas."', null, { page }); 
    await And('envio o formulário de criação do bug', null, { page }); 
    await Then('a criação do bug deve ser impedida', null, { page }); 
    await And('o resumo deve ser indicado como obrigatório', null, { page }); 
  });

  test('[FE-02] Impedir a criação quando a descrição está em branco', { tag: ['@spec_id:FEAT-002', '@rf_id:RF-CA2', '@test_id:TC-004', '@regression'] }, async ({ When, Then, And, page }) => { 
    await When('informo o resumo "Erro no login"', null, { page }); 
    await And('envio o formulário de criação do bug', null, { page }); 
    await Then('a criação do bug deve ser impedida', null, { page }); 
    await And('a descrição deve ser indicada como obrigatória', null, { page }); 
  });

  test('[FE-03] Impedir a criação quando resumo e descrição estão em branco', { tag: ['@spec_id:FEAT-002', '@rf_id:RF-CA2', '@test_id:TC-005', '@regression'] }, async ({ When, Then, And, page }) => { 
    await When('envio o formulário de criação do bug', null, { page }); 
    await Then('a criação do bug deve ser impedida', null, { page }); 
    await And('resumo e descrição devem ser indicados como obrigatórios', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\steps\\bug.validation.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":14,"tags":["@spec_id:FEAT-002","@rf_id:RF-CA2","@test_id:TC-002","@smoke"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que o usuário realizou login","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E seleciono o projeto \"PROJETO TESTE\"","isBg":true,"stepMatchArguments":[{"group":{"start":20,"value":"\"PROJETO TESTE\"","children":[{"start":21,"value":"PROJETO TESTE","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"E clico no menu \"Criar Tarefa\"","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Criar Tarefa\"","children":[{"start":15,"value":"Criar Tarefa","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"Quando informo o resumo \"Erro no login\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Erro no login\"","children":[{"start":18,"value":"Erro no login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"E informo a descrição \"O usuário não consegue acessar o sistema com credenciais válidas.\"","stepMatchArguments":[{"group":{"start":20,"value":"\"O usuário não consegue acessar o sistema com credenciais válidas.\"","children":[{"start":21,"value":"O usuário não consegue acessar o sistema com credenciais válidas.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"E envio o formulário de criação do bug","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Então o bug deve ser criado com sucesso","stepMatchArguments":[]}]},
  {"pwTestLine":19,"pickleLine":21,"tags":["@spec_id:FEAT-002","@rf_id:RF-CA2","@test_id:TC-003","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que o usuário realizou login","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E seleciono o projeto \"PROJETO TESTE\"","isBg":true,"stepMatchArguments":[{"group":{"start":20,"value":"\"PROJETO TESTE\"","children":[{"start":21,"value":"PROJETO TESTE","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"E clico no menu \"Criar Tarefa\"","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Criar Tarefa\"","children":[{"start":15,"value":"Criar Tarefa","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"Quando informo a descrição \"O usuário não consegue acessar o sistema com credenciais válidas.\"","stepMatchArguments":[{"group":{"start":20,"value":"\"O usuário não consegue acessar o sistema com credenciais válidas.\"","children":[{"start":21,"value":"O usuário não consegue acessar o sistema com credenciais válidas.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"E envio o formulário de criação do bug","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Então a criação do bug deve ser impedida","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"E o resumo deve ser indicado como obrigatório","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":28,"tags":["@spec_id:FEAT-002","@rf_id:RF-CA2","@test_id:TC-004","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que o usuário realizou login","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E seleciono o projeto \"PROJETO TESTE\"","isBg":true,"stepMatchArguments":[{"group":{"start":20,"value":"\"PROJETO TESTE\"","children":[{"start":21,"value":"PROJETO TESTE","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"E clico no menu \"Criar Tarefa\"","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Criar Tarefa\"","children":[{"start":15,"value":"Criar Tarefa","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"Quando informo o resumo \"Erro no login\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Erro no login\"","children":[{"start":18,"value":"Erro no login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":30,"keywordType":"Action","textWithKeyword":"E envio o formulário de criação do bug","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":31,"keywordType":"Outcome","textWithKeyword":"Então a criação do bug deve ser impedida","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":32,"keywordType":"Outcome","textWithKeyword":"E a descrição deve ser indicada como obrigatória","stepMatchArguments":[]}]},
  {"pwTestLine":33,"pickleLine":35,"tags":["@spec_id:FEAT-002","@rf_id:RF-CA2","@test_id:TC-005","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que o usuário realizou login","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E seleciono o projeto \"PROJETO TESTE\"","isBg":true,"stepMatchArguments":[{"group":{"start":20,"value":"\"PROJETO TESTE\"","children":[{"start":21,"value":"PROJETO TESTE","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"E clico no menu \"Criar Tarefa\"","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Criar Tarefa\"","children":[{"start":15,"value":"Criar Tarefa","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"Quando envio o formulário de criação do bug","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Então a criação do bug deve ser impedida","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"E resumo e descrição devem ser indicados como obrigatórios","stepMatchArguments":[]}]},
]; // bdd-data-end