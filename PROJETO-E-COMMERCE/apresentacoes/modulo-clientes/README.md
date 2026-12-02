# UX – UtiliStore | Módulo de Clientes — roteiro de fala (2 minutos)

01/12/2026 · Gabriel Luis Barbosa Souza

Apresentação: https://claude.ai/artifact/8cnwYAGGMdhoNmreLMk8KA

Cerca de 230 palavras, em média 2 palavras por segundo, o que deixa tempo para trocar o slide e apontar as telas. Ensaie com cronômetro.

| Slide | Tempo | Fala |
|---|---|---|
| 1 · UX – UtiliStore | 10 s | Nossa equipe cuidou do módulo de clientes do UtiliStore: melhorar a experiência do cliente e organizar a conta. Esta é a tela atual. |
| 2 · O protótipo e o que precisava melhorar | 20 s | Antes do site final, fizemos este protótipo, que está na documentação. Ao lado, o login e o cadastro publicados. O protótipo corrige o que encontramos: tira opções sem função, aceita e-mail ou telefone, mostra o erro em cada campo e deixa os avisos acessíveis. |
| 3 · Proto-personas e jornada do cliente | 20 s | Usamos duas proto-personas, sem entrevistas. A Mariana tem pressa e quer ver os pedidos. O José tem medo de errar e precisa de mensagens claras. A jornada é curta: acessar, entrar, ir ao painel e ver perfil ou pedidos. |
| 4 · Estrutura das telas, antes do visual final | 25 s | Estes são os wireframes das telas do site. No login e no cadastro, a marca fica à esquerda e o formulário à direita, um campo por linha. Depois do login, o dashboard tem um menu lateral fixo: pedidos, perfil e configurações ficam sempre a um clique. |
| 5 · Como o planejamento aparece no sistema | 30 s | No site publicado, o menu lateral reúne as funções da conta. Os pedidos têm filtro por status e detalhes. No cadastro, o erro aparece embaixo de cada campo. Os status têm cor e texto, e o perfil confirma quando salva. Falta validar: no celular a página passa da tela, e há avisos e cores com problemas de acessibilidade. |
| 6 · O que foi realmente desenvolvido | 15 s | Login, cadastro e perfil funcionam com a API. Dashboard e configurações estão parciais, e pedidos ainda são só visuais. O próximo passo é ligar os pedidos à API. Obrigado. |

**Total: 120 segundos.**

## Fontes das imagens

- Slides 1 e 5: capturas do site publicado (utilistore-frontend.onrender.com), tiradas em 01/12/2026 com a conta de teste logada.
- Slide 2: protótipo da documentação (Entrega 08), feito antes do site final, e 4 capturas do login e do cadastro publicados, enviadas pela equipe (arquivos `pub-*.png`).
- Slide 4: wireframes em baixa fidelidade das telas do site (login, cadastro, dashboard e perfil), desenhados a partir das telas publicadas. Os arquivos de origem estão em `wireframes-site/`.

## Como a tabela do slide 6 foi preenchida

- **Login:** entrada pela API feita no site.
- **Cadastro:** as validações foram testadas na tela. O envio à API foi conferido no código, mas não testado ao vivo, para não criar contas no sistema publicado.
- **Dashboard:** o nome vem da API (`/auth/me`). Indicadores, pedidos, ofertas e produtos são dados fixos no `dashboard.js`.
- **Perfil:** "Salvar alterações" foi testado sem mudar os dados. A API respondeu 200 e a tela mostrou "Perfil atualizado com sucesso!".
- **Configurações:** o código chama a API (`/clientes/me/senha` e `DELETE /clientes/me`). Não foi testado ao vivo porque trocaria a senha ou excluiria a conta. A tela está sem estilo.
- **Pedidos:** a lista e os detalhes funcionam na tela, mas os dados são fixos e não existe rota de pedidos na API.
## Wireframes no Figma

Arquivo: https://www.figma.com/design/TJc3OA425X7YquTClV4nqb

As telas estão em baixa fidelidade, em tons de cinza, e foram desenhadas a partir do site publicado. Estão organizadas em quatro linhas:

1. **Desktop · acesso:** 01 Login, 02 Cadastro, 01b Login com erros e 02b Cadastro com erros.
2. **Desktop · área do cliente:** 03 Dashboard, 04 Detalhes do pedido, 05 Perfil e 06 Configurações.
3. **Desktop · abas:** 07 Carrinho, 08 Favoritos, 10 Endereços (as três com o aviso "em construção") e 09 Produtos (grade de produtos).
4. **Celular · 375 px:** M01 Login, M01b Login com erros, M02 Cadastro, M02b Cadastro com erros, M03 Dashboard, M04 Menu aberto e M05 Perfil.

Campo, botões, item de menu e nota são componentes do arquivo. O campo tem as propriedades "Mostrar erro" e "Texto do erro".
