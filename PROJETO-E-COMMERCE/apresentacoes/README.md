# Apresentações de UI e UX (1 min 25 s cada) — roteiro de fala

30/11/2026 · Gabriel Luis Barbosa Souza

- UI: https://claude.ai/artifact/697wrgAWojiPo1PLo4qx8C
- UX: https://claude.ai/artifact/3Hhc7MjwR2qQymf4hr9jPa

Cada apresentação tem 6 slides, cerca de 15 segundos cada. O tempo de cada fala está entre parênteses; o mesmo texto está nas notas do apresentador.

## UI — Interface do UtiliStore

**Slide 1 · Interface do UtiliStore**  
(0–8 s) Boa tarde. Vou apresentar a interface do UtiliStore, uma loja on-line de utilidades para a casa: a identidade visual, o Design System e o protótipo.

**Slide 2 · Partimos de um módulo de login e chegamos a uma loja completa**  
(8–22 s) O projeto tinha só o módulo de clientes, mas já tinha uma identidade: o azul-marinho, a fonte Inter e os cantos arredondados. Mantivemos essa base e desenhamos o que faltava: loja, carrinho, checkout e painel, com uma meta clara de consistência, acessibilidade e responsividade.

**Slide 3 · O azul transmite confiança; o laranja aponta para a compra**  
(22–37 s) A paleta tem uma função para cada cor. Os tons de azul dão confiança e organizam a tela, inclusive o anel de foco para quem navega pelo teclado. O laranja é reservado às ações de compra, para que o cliente encontre o botão sem procurar. Todas as combinações têm contraste medido.

**Slide 4 · Uma escala de texto e componentes com todos os estados**  
(37–52 s) Tudo virou um Design System. Uma única fonte, a Inter, com uma escala fixa de tamanhos. E componentes reutilizáveis, do botão ao card de produto, cada um com oito estados documentados: normal, hover, foco, ativo, desativado, carregando, erro e sucesso.

**Slide 5 · 19 telas: a loja do cliente e o painel do administrador**  
(52–68 s) Com essas regras, desenhamos 19 telas. São 12 telas da loja, da vitrine ao checkout e à conta do cliente. E 7 telas do painel administrativo: o dashboard mostra primeiro o que precisa de ação hoje, depois os indicadores, as vendas e os pedidos por status. Como a API ainda não tem essas funções, os dados do painel aparecem como demonstração.

**Slide 6 · Cada tela pensada para computador, tablet e celular**  
(68–85 s) Por fim, a responsividade. Não é só encolher a tela: no celular, o menu da conta vira abas, as tabelas viram cartões e os campos têm 16 pixels para o teclado não dar zoom. O resultado é uma interface única, consistente e acessível em qualquer aparelho. Obrigado.

## UX — Experiência do UtiliStore

**Slide 1 · Experiência do UtiliStore**  
(0–8 s) Boa tarde. Vou apresentar a experiência do UtiliStore: como pesquisamos, que jornada desenhamos, o que decidimos e como avaliamos.

**Slide 2 · Começamos pelo código real, não por suposições**  
(8–22 s) Antes de desenhar, analisamos o código. Só existia o módulo de clientes; loja, carrinho e pedidos não existiam. Também achamos falhas, como o login só por e-mail e um cadastro que travava. Daí veio o princípio do projeto: cada tela diz se é real ou demonstração.

**Slide 3 · Três pessoas, três necessidades, três respostas de design**  
(22–37 s) Desenhamos para três personas. A Mariana compra pelo celular, com pressa: ela ganhou um botão de compra em destaque e um checkout curto. O José, de 63 anos, usa fonte ampliada: textos maiores, contraste alto e erros claros. E o Rafael, o administrador, ganhou um painel feito para produtividade.

**Slide 4 · Uma jornada de compra em cinco passos, sem retrabalho**  
(37–52 s) A jornada de compra tem cinco passos, do início à confirmação. O checkout, em destaque, tem quatro etapas e reaproveita os dados da conta, para ninguém digitar duas vezes. Ao todo, documentamos dez fluxos, com as validações e as mensagens de erro de cada um.

**Slide 5 · Erros que ensinam e telas que dizem a verdade**  
(52–67 s) Nas decisões, o foco foi o erro. A regra aparece antes, e a mensagem fica no próprio campo, dizendo o que fazer. O cadastro foi alinhado à nova API, com CPF validado. E tudo funciona pelo teclado, com foco visível e avisos para leitores de tela.

**Slide 6 · Verificado antes de entregar**  
(67–85 s) Por fim, avaliamos. Na acessibilidade, 36 critérios da WCAG atendidos e 7 falhas corrigidas. Na usabilidade, 18 problemas encontrados pelas heurísticas de Nielsen. E, ao aplicar o projeto nas telas reais, corrigimos um bug que impedia o cadastro. O próximo passo é testar com usuários reais. Obrigado.
