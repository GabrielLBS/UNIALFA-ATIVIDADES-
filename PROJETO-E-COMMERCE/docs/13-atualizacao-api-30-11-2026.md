# UtiliStore UX/UI — Atualização de 30/11/2026: nova versão da API

30/11/2026 · Gabriel Luis Barbosa Souza

Base: branch `api-login-integrada`, commit `55da825`. Esta atualização compara o código novo com o que foi analisado em 14/11/2026 (commit `318f7d2`) e registra o que mudou no projeto de UX por causa disso. O backend não foi alterado.

## O que mudou na API

| Tema | Antes (14/11) | Agora (30/11) |
|---|---|---|
| Cadastro | Não existia rota; a tela só simulava | `POST /api/clientes` (público) grava o cliente |
| CPF | Não existia no banco | Obrigatório, com dígitos verificadores, único (`cpf VARCHAR(14) NOT NULL UNIQUE`) |
| Regra de senha | Login exigia 4+, cadastro 6+ | 8+ caracteres com letras e números (até 72 bytes), no cadastro e na troca de senha |
| Duplicidade | "E-mail ou telefone já cadastrado." (só no `PUT /me`) | Uma mensagem por campo: "Este e-mail já está cadastrado.", "Este CPF já está cadastrado.", "Este telefone já está cadastrado." |
| Perfil | Rotas quebravam (funções ausentes no model) | `PUT /me`, `PUT /me/senha` e `DELETE /me` funcionam; `PUT /me` aceita `biografia` (até 200 caracteres) |
| Endereços | Rotas escritas mas não registradas | Rotas e model **removidos** (sobrou só `enderecoController.js`, sem uso) |
| Data de nascimento | — | Não existe no banco; o `cadastro.js` ainda envia `dataNascimento` |
| Usuário de teste | `cliente@utilistore.com` / `62999999999`, senha `123456` | Mesmo login, senha `Teste1234`, CPF `529.982.247-25` |

## O que mudou no projeto de UX

| Entrega | Mudança |
|---|---|
| 08 · Protótipo — Cadastro | Passa a ser **Real** (`POST /api/clientes`). Entrou o campo CPF com máscara e validação de dígitos; a regra de senha mostrada antes do erro é "Mínimo de 8 caracteres, com letras e números"; os erros de duplicidade aparecem no campo certo, com o texto da API; o botão mostra "Criando conta…". O aviso "Cadastro em demonstração" saiu e no lugar há uma nota explicando por que o CPF é pedido. O sucesso leva ao login, como faz o sistema real. Data de nascimento **não** é pedida |
| 08 · Protótipo — Login | Senha de teste `Teste1234`; sem regra de tamanho no login (a API só confere a senha) |
| 08 · Protótipo — Minha conta | Novo campo Biografia (opcional, contador de 200 caracteres). Nova senha com a regra 8+ letras e números. Endereços viram **Demo**, com aviso "Sem rota na API". O modal de exclusão deixou de falar em endereços |
| 08 · Protótipo — Checkout | Etapa de entrega passa a **Demo** (não há rota de endereços) |
| 06 · Design System — Input | Exemplo de erro e regra de senha atualizados para 8+ letras e números |
| 05 · Fluxos | Fluxo 1 (Cadastro) atualizado abaixo |
| 04 · Arquitetura | Cadastro: Real. Endereços (conta e checkout): Demo |

### Fluxo 1 — Cadastro de cliente (Real), versão nova

```mermaid
flowchart TD
  A(["Login: clica em Criar conta"]) --> B["Preenche nome, CPF, e-mail, telefone, senha e confirmação"]
  B --> C{"Nome com 3+ letras e CPF válido?"}
  C -- não --> C1["Erro no campo: Informe seu nome completo / Informe um CPF válido"] --> B
  C -- sim --> D{"E-mail e telefone em formato válido?"}
  D -- não --> D1["Erro no campo: Digite um e-mail válido / celular com DDD"] --> B
  D -- sim --> E{"Senha 8+ com letras e números e igual à confirmação?"}
  E -- não --> E1["Erro: Use ao menos 8 caracteres, com letras e números / As senhas não coincidem"] --> B
  E -- sim --> F["Botão em carregamento: Criando conta…"]
  F --> G{"API: e-mail, CPF ou telefone já cadastrado?"}
  G -- sim --> G1["Erro no campo certo (API): Este e-mail / CPF / telefone já está cadastrado."] --> B
  G -- não --> H(["Sucesso (API): Cadastro realizado com sucesso → Ir para o login"])
```

## Problemas encontrados nas telas reais de login e cadastro

Lidos no código do front-end e, no caso do cadastro, confirmados abrindo a página no navegador.

1. **O cadastro não envia.** O `cadastro.js` procura `birthDate` e `birthDateError`, que não existem no `cadastro.html`. Ao clicar em "Criar conta" com dados válidos, o navegador para com o erro `Cannot set properties of null`, e a pessoa não vê nenhuma mensagem. Confirmado em teste local.
2. **Campo que o sistema não guarda.** Mesmo corrigido o item 1, `dataNascimento` seria enviado e ignorado pela API.
3. **Login só por e-mail.** A API aceita e-mail ou telefone, mas a tela valida formato de e-mail e exige senha de 4+ caracteres, regra que não existe na API.
4. **Botão "Google" envia o formulário.** Ele não tem `type="button"`, então tenta fazer login.
5. **Seletor Usuário/Vendedor sem efeito.** "Vendedor" fica desabilitado; o seletor ocupa espaço e confunde.
6. **Erros não são anunciados.** Alertas e mensagens de campo não têm `role="alert"` nem ligação com o campo (`aria-describedby`, `aria-invalid`).
7. **Contraste e foco.** Vermelho `#e5484d` (3,9:1), verde `#1fa971` (3,0:1) e placeholder `#9aa0b4` (2,6:1) ficam abaixo de 4,5:1; os campos têm `outline: none`.
8. **"Esqueci minha senha" expõe o e-mail.** A mensagem simulada confirma o e-mail digitado; o texto deve ser neutro.
9. **HTML malformado.** Uma tag `</u>` sem abertura no login.

A aplicação do projeto nessas duas telas está em [`implementacao/`](../implementacao/README.md): os 9 problemas foram corrigidos no front-end.
