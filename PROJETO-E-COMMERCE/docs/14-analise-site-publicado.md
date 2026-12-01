# UtiliStore — Análise do site publicado

01/12/2026 · Gabriel Luis Barbosa Souza

Site analisado: <https://utilistore-frontend.onrender.com>. A API usada é <https://utilistore-p3zv.onrender.com>.

Como foi feita a análise:
- Abri o site no navegador, no tamanho de computador e de celular (375 px).
- Li o código que o site carrega e conferi o que aparece na tela.
- Na API, só chamei o endereço que diz se ela está no ar.
- Não fiz login nem cadastro de verdade, para não criar contas no sistema publicado. Por isso, a área do cliente (`dashboard.html`) foi analisada apenas pelo código.

## Situação geral

- O site e a API estavam no ar. A API respondeu em 0,2 s com "API do Marketplace funcionando!".
- O site publicado é a branch `deploy-render`, atualizada em 01/12/2026. As melhorias de UX da pasta `implementacao/` **não estão nesse site**. O patch daquela pasta também não se aplica direto a essa branch, porque o endereço da API e o `cadastro.js` mudaram.
- As duas páginas fazem uma chamada à API logo ao abrir. Isso ajuda a "acordar" o servidor antes de a pessoa enviar o formulário.

## O que funciona

- **Cadastro:** envia os dados certos para a API (nome, CPF, e-mail, telefone e senha). O erro do campo `birthDate`, que travava o envio, não existe nessa versão. Tem máscara de CPF e de telefone e exige senha de 8 caracteres ou mais, com letras e números.
- **Login:** é feito pela API. O token fica guardado no navegador e a pessoa vai para a área do cliente.
- **Área do cliente:** sem token, a página manda a pessoa de volta ao login. Carrega o perfil por `GET /api/auth/me` e salva por `PUT /api/clientes/me`, com nome, e-mail, telefone e biografia. Também troca a senha e exclui a conta pela API.

## Problemas encontrados

Os problemas estão em ordem de prioridade para a apresentação.

| # | Problema | Onde | Como foi verificado |
|---|---|---|---|
| 1 | O botão "Continuar com Google" envia o formulário de login: ao clicar, aparecem "Informe seu e-mail." e "Informe sua senha." | Login | Testado no navegador |
| 2 | Pedidos e produtos da área do cliente são dados de exemplo sem nenhum aviso na tela. Além disso, são eletrônicos (fone, mouse, teclado), e não utilidades para a casa | Área do cliente | Código |
| 3 | O menu tem "Endereços", mas as rotas de endereço foram removidas da API. O perfil oferece o tipo "Vendedor", que o sistema não aceita | Área do cliente | Código |
| 4 | O login aceita só e-mail e exige senha de 4 caracteres ou mais. A API aceita e-mail ou telefone e não tem regra de tamanho no login | Login | Código |
| 5 | Os campos "Vendedor" (desabilitado), "Lembrar-me" e "Tipo de cadastro" não têm efeito | Login e cadastro | Código e tela |
| 6 | "Esqueci minha senha" confirma o e-mail digitado ("link enviado (simulado) para …") | Login | Código |
| 7 | No celular, com campos vazios, o aviso geral fica fora da tela (acima da área visível) e o foco continua no botão | Cadastro | Testado a 375 px |
| 8 | O CPF só é conferido pelo número de dígitos. Um CPF inválido vai para a API, e o erro aparece só no aviso geral, não no campo | Cadastro | Código |
| 9 | Os avisos não têm `role="alert"`, então o leitor de tela não os lê. Os campos não têm contorno de foco (`outline: none`) | Login e cadastro | Código |
| 10 | Contraste abaixo de 4,5:1: vermelho `#e5484d` (3,9:1) e verde `#1fa971` (3,0:1) | Login e cadastro | CSS |
| 11 | Campos com fonte de 14,7 px: o iPhone dá zoom ao tocar no campo | Cadastro | Medido a 375 px |
| 12 | A imagem do logo tem `alt="Logo"`, há uma tag `</u>` sem abertura e o campo de e-mail usa o ícone de pessoa | Login e cadastro | Código |
| 13 | Para excluir a conta aparece a caixa padrão do navegador (`confirm`), fora do visual do sistema | Área do cliente | Código |

## Riscos para o dia da apresentação

- **Servidor "dormindo":** no plano gratuito do Render, o serviço para depois de um tempo sem acesso, e a primeira chamada pode demorar perto de um minuto. Abra o site e faça um login de teste alguns minutos antes de apresentar.
- **Diferença entre o protótipo e o site:** as apresentações mostram o protótipo, com login por e-mail ou telefone, erros no próprio campo e dados de demonstração identificados. O site publicado ainda não tem isso. Se for mostrar o site, apresente-o como "implementação atual" e o protótipo como "proposta de UX/UI".
- **Conta de teste:** confirme antes que o usuário de teste existe no banco do Render. A senha `Teste1234` vale para o banco local criado com `npm run seed`. Não se sabe se o mesmo usuário foi criado no banco publicado.

## Próximo passo sugerido

Adaptar as mudanças da pasta `implementacao/` para a branch `deploy-render`, mantendo o endereço da API de produção. Depois disso, publicar de novo, para que o site mostre o que o projeto de UX propõe.
