# language: pt

Funcionalidade: Validar os campos obrigatórios na criação de bug
  Como um usuário do MantisBT
  Quero informar resumo e descrição ao criar um bug
  Para que o bug possa ser registrado corretamente

  Contexto:
    Dado que o usuário realizou login
    E seleciono o projeto "PROJETO TESTE"
    E clico no menu "Criar Tarefa"

  @spec_id:FEAT-002 @rf_id:RF-CA2 @test_id:TC-002 @smoke
  Cenário: [FP-01] Criar um bug com resumo e descrição preenchidos
    Quando informo o resumo "Erro no login"
    E informo a descrição "O usuário não consegue acessar o sistema com credenciais válidas."
    E envio o formulário de criação do bug
    Então o bug deve ser criado com sucesso

  @spec_id:FEAT-002 @rf_id:RF-CA2 @test_id:TC-003 @regression
  Cenário: [FE-01] Impedir a criação quando o resumo está em branco
    Quando informo a descrição "O usuário não consegue acessar o sistema com credenciais válidas."
    E envio o formulário de criação do bug
    Então a criação do bug deve ser impedida
    E o resumo deve ser indicado como obrigatório

  @spec_id:FEAT-002 @rf_id:RF-CA2 @test_id:TC-004 @regression
  Cenário: [FE-02] Impedir a criação quando a descrição está em branco
    Quando informo o resumo "Erro no login"
    E envio o formulário de criação do bug
    Então a criação do bug deve ser impedida
    E a descrição deve ser indicada como obrigatória

  @spec_id:FEAT-002 @rf_id:RF-CA2 @test_id:TC-005 @regression
  Cenário: [FE-03] Impedir a criação quando resumo e descrição estão em branco
    Quando envio o formulário de criação do bug
    Então a criação do bug deve ser impedida
    E resumo e descrição devem ser indicados como obrigatórios