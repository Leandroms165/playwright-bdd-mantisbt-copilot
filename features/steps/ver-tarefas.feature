# language: pt

Funcionalidade: Visualização de tarefas no MantisBT
  Como usuário do MantisBT
  Quero consultar tarefas e os filtros da listagem
  Para acompanhar as tarefas disponíveis

  Contexto:
    Dado que o usuário realizou login
    E clico no menu "Ver Tarefas"

  @spec_id:FEAT-003 @rf_id:RF-CA3 @test_id:TC-006 @smoke
  Cenário: [FP-01] Exibir a tarefa observada na listagem
    Então a lista exibe o identificador "0000001" com o resumo "Erro no login"

  @spec_id:FEAT-003 @rf_id:RF-CA3 @test_id:TC-007 @regression
  Cenário: [FA-01] Mostrar a ordenação e a quantidade padrão por página
    Então o painel de filtros mostra 50 tarefas por página e ordenação "Atualizado Descendente"

  @spec_id:FEAT-003 @rf_id:RF-CA3 @test_id:TC-008 @regression
  Cenário: [FE-01] Exibir listagem vazia para uma pesquisa sem correspondências
    Quando pesquiso a lista de tarefas pelo texto "consulta-sem-resultados-qa-789xyz"
    Então o contador da listagem informa "0 - 0 / 0"
    E não há tarefas na tabela de resultados

  @spec_id:FEAT-003 @rf_id:RF-CA3 @test_id:TC-009 @regression
  Cenário: [FA-02] Indicar o intervalo quando há uma única tarefa
    Então o contador da listagem informa "1 - 1 / 1"
