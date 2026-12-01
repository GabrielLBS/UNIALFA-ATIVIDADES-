# UX/UI – UtiliStore | Módulo de Clientes — roteiro de fala (2 minutos)

01/12/2026 · Gabriel Luis Barbosa Souza

Apresentação: https://claude.ai/artifact/8cnwYAGGMdhoNmreLMk8KA

Cerca de 230 palavras, em média 2 palavras por segundo, o que deixa tempo para trocar o slide e apontar as telas. Ensaie com cronômetro.

| Slide | Tempo | Fala |
|---|---|---|
| 1 · UX/UI – UtiliStore | 10 s | Nossa equipe cuidou do módulo de clientes do UtiliStore: melhorar a experiência do cliente e organizar a conta. Esta é a tela atual. |
| 2 · Como era a interface e o que precisava melhorar | 20 s | Este é o login que recebemos, e ele ainda está no ar. Tem opções que não funcionam: Vendedor, Lembrar-me e o botão do Google. E só aceita e-mail. No protótipo novo, a tela ficou só com o que funciona. |
| 3 · Proto-personas e jornada do cliente | 20 s | Usamos duas proto-personas, sem entrevistas. A Mariana tem pressa e quer ver os pedidos. O José tem medo de errar e precisa de mensagens claras. A jornada é curta: acessar, entrar, ir ao painel e ver perfil ou pedidos. |
| 4 · As telas foram planejadas antes do visual final | 25 s | Antes do visual, planejamos as telas em wireframe. No login, um campo para e-mail ou telefone. Na conta, um menu lateral reúne dados, segurança, endereços e pedidos, tudo a um clique. Nos pedidos, filtro por status e detalhes. |
| 5 · Como o planejamento aparece no sistema | 30 s | No site publicado, o menu lateral reúne as funções da conta. Os pedidos têm filtro por status e detalhes. No cadastro, o erro aparece embaixo de cada campo. Na interface, usamos o azul da marca, a fonte Inter e status com cor e texto. Falta validar: no celular a página passa da tela, e há avisos e cores com problemas de acessibilidade. |
| 6 · O que foi realmente desenvolvido | 15 s | Login, cadastro e perfil funcionam com a API. Dashboard e configurações estão parciais, e pedidos ainda são só visuais. O próximo passo é ligar os pedidos à API. Obrigado. |

**Total: 120 segundos.**

## Fontes das imagens

- Slides 1, 2 e 5: capturas do site publicado (utilistore-frontend.onrender.com), tiradas em 01/12/2026 com a conta de teste logada.
- Slide 2 (direita): protótipo de alta fidelidade (Entrega 08).
- Slide 4: wireframes em baixa fidelidade (Entrega 07).

## Como a tabela do slide 6 foi preenchida

- **Login:** entrada pela API feita no site.
- **Cadastro:** as validações foram testadas na tela. O envio à API foi conferido no código, mas não testado ao vivo, para não criar contas no sistema publicado.
- **Dashboard:** o nome vem da API (`/auth/me`). Indicadores, pedidos, ofertas e produtos são dados fixos no `dashboard.js`.
- **Perfil:** "Salvar alterações" foi testado sem mudar os dados. A API respondeu 200 e a tela mostrou "Perfil atualizado com sucesso!".
- **Configurações:** o código chama a API (`/clientes/me/senha` e `DELETE /clientes/me`). Não foi testado ao vivo porque trocaria a senha ou excluiria a conta. A tela está sem estilo.
- **Pedidos:** a lista e os detalhes funcionam na tela, mas os dados são fixos e não existe rota de pedidos na API.