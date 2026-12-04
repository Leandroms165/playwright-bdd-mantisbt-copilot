# language: pt

Funcionalidade: Criação de bug no MantisBT
  Como um usuário do MantisBT
  Quero registrar um bug
  Para que o problema seja acompanhado pela equipe

  Contexto:
    Dado que o usuário realizou login
    E acessa o MantisBT

  @spec_id:FEAT-001 @rf_id:RF-CA1 @test_id:TC-001 @smoke
  Cenário: [FP-01] Criar um bug com todos os campos obrigatórios preenchidos
    Quando clico no menu "Criar Tarefa"
    E seleciona a categoria "[Todos os Projetos] General"
    E informo o resumo "Erro no login"
    E informo a descrição "O usuário não consegue acessar o sistema com credenciais válidas."
    E envio o formulário de criação do bug
    Então o bug deve ser criado com sucesso
    E o bug deve aparecer na lista com status "novo"