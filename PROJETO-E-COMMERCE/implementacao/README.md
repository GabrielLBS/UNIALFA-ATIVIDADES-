# Implementação: login e cadastro reais com o projeto de UX

30/11/2026 · Gabriel Luis Barbosa Souza

Aplicação do protótipo (telas 02 · Login e 03 · Cadastro) e do Design System nas duas telas iniciais do UtiliStore, sobre a branch `api-login-integrada` (commit `55da825`). Só o front-end mudou; **a API não foi alterada**.

## Como aplicar no repositório do UtiliStore

Não há permissão de escrita em `NelmarBarrosMalko/utilistore`, por isso as mudanças estão aqui de duas formas:

- **Patch** (recomendado): na raiz do repositório do UtiliStore, na branch `api-login-integrada`:
  ```bash
  git checkout -b ux/login-cadastro
  git am 0001-ux-login-cadastro.patch
  ```
- **Arquivos prontos**: copie o conteúdo de `utilistore/` por cima da pasta `utilistore/` do projeto (6 arquivos: `index.html`, `cadastro.html`, `style.css`, `js/login.js`, `js/cadastro.js`, `js/utils.js`).

O `dashboard.html` também carrega `utils.js`; as funções antigas continuam com o mesmo nome e os mesmos parâmetros, só ganharam parâmetros opcionais.

## O que mudou

| Problema na tela original | Correção | Referência no projeto de UX |
|---|---|---|
| Cadastro travava ao enviar: `cadastro.js` lia o campo `birthDate`, que não existe (erro de JavaScript, sem mensagem para a pessoa) | Data de nascimento removida do script; a API também não guarda esse dado | Atualização 30/11, item 1 |
| CPF só tinha a contagem de 11 números | Validação pelos dígitos verificadores, igual à da API | Fluxo 1 |
| Erros da API apareciam só no topo ("Este CPF já está cadastrado.") | A mensagem vai para o campo certo (CPF, e-mail, telefone, senha, nome), com foco nele | Decisões 03 · P7 |
| Regras só apareciam depois do erro | Textos de ajuda antes: formato do CPF, uso do e-mail e do telefone, regra da senha | Decisões 03 · P7; WCAG 3.3.2 |
| Login aceitava só e-mail e exigia senha de 4+ (regra que a API não tem) | Campo "E-mail ou telefone", como a API aceita; sem regra de tamanho no login | Decisões 02 |
| Botão "Continuar com Google" sem `type`, enviava o formulário de login | Removido: não existe login com Google na API | Briefing: não inventar funcionalidades |
| Seletor Usuário/Vendedor (Vendedor desabilitado) e "Lembrar-me" sem efeito | Removidos; a nota "Cadastro exclusivo para clientes" ficou no cadastro | Heurística 8 (estética minimalista) |
| "Esqueci minha senha" confirmava o e-mail digitado | Mensagem neutra e rotulada como demonstração; Esc fecha, foco fica no modal e volta ao botão | Decisões 02; WCAG 2.1.2 e 2.4.3 |
| Alertas e erros não eram anunciados | `role="alert"` (erro) e `role="status"` (sucesso); `aria-invalid` e `aria-describedby` nos campos; foco vai para o primeiro campo com erro | WCAG 4.1.3 e 3.3.1 |
| Vermelho 3,9:1, verde 3,0:1, placeholder 2,6:1; campos com `outline: none` | Vermelho `#C62828`, verde `#15803D`, placeholder `#5B6178` (todos 4,5:1 ou mais); contorno de foco visível em campos e botões | WCAG 1.4.3 e 2.4.7 |
| Ícone de mostrar senha em emoji (🙈/👁️) | Ícones Boxicons com `aria-pressed` e rótulo "Mostrar/Esconder senha" | Design System · Input |
| Tag `</u>` sem abertura; logo com `alt="Logo"` | HTML corrigido; `alt="UtiliStore"`; ícones decorativos com `aria-hidden` | WCAG 1.1.1 |
| Botão de envio sem estado | "Entrando…" / "Criando conta…", desabilitado durante o envio, com `aria-busy` | Design System · Button |

Também: link "Pular para o formulário" para quem usa teclado e respeito a `prefers-reduced-motion`.

## Como foi testado

Em navegador (Chrome, sem a API rodando: as respostas da API foram simuladas no teste com os textos reais do `clienteService.js` e do `authService.js`):

- Cadastro vazio → 6 erros, alerta com `role="alert"`, foco no Nome, `aria-invalid="true"`.
- Máscaras: `11144477735` vira `111.444.777-35`; `62988887777` vira `(62) 98888-7777`.
- Resposta 400 "Este e-mail já está cadastrado." → mensagem no campo E-mail, com foco nele. O corpo enviado não tem mais `dataNascimento`.
- Resposta 201 → "Cadastro realizado com sucesso!" e volta ao login.
- Login com `(62) 99999-9999` → enviado como `login`; resposta 401 aparece no alerta, que recebe o foco.
- Modal de recuperação: foco no campo ao abrir, mensagem neutra, Esc fecha e o foco volta ao botão.
- 375px de largura: sem rolagem horizontal. Nenhum erro de JavaScript.

Os ícones (Boxicons) e a fonte Inter vêm da internet e não carregaram no ambiente de teste, por isso não aparecem nas capturas da pasta `capturas/`.

Usuário de teste da API (`npm run seed`): `cliente@utilistore.com` ou `62999999999`, senha `Teste1234`.
