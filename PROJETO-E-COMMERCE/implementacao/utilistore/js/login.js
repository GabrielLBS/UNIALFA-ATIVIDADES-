/* ===========================================================
  LOGIN.JS
  Lógica da página de login (index.html): autenticação real via
  API e modal de "esqueci minha senha" (ainda simulado).
  Depende das funções definidas em utils.js (carregue-o antes).
   =========================================================== */

function initLoginPage() {
  const loginForm = document.getElementById("loginForm");
  const alertBox = document.getElementById("alertBox");

  const loginInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const loginError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");

  const togglePasswordBtn = document.getElementById("togglePassword");

  // Botão de mostrar/esconder senha
  togglePasswordBtn.addEventListener("click", () => {
    togglePasswordVisibility(passwordInput, togglePasswordBtn);
  });

  // Limpa o erro do campo assim que a pessoa volta a digitar
  [[loginInput, loginError], [passwordInput, passwordError]].forEach(([input, error]) => {
    input.addEventListener("input", () => setFieldError(error, "", input));
  });

  // URL base da API. Ajuste aqui se a API rodar em outro endereço/porta.
  const API_BASE_URL = "http://localhost:3000";

  // Envio do formulário de login
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideAlert(alertBox);
    setFieldError(loginError, "", loginInput);
    setFieldError(passwordError, "", passwordInput);

    const login = loginInput.value.trim();
    const password = passwordInput.value.trim();

    // A API aceita e-mail ou telefone (com ou sem máscara) no campo "login".
    // A regra de tamanho da senha é do cadastro; aqui a API só confere a senha.
    const pareceEmail = login.includes("@");
    let firstInvalid = null;

    if (!login) {
      setFieldError(loginError, "Informe seu e-mail ou telefone.", loginInput);
      firstInvalid = loginInput;
    } else if (pareceEmail ? !isValidEmail(login) : !isValidPhone(login)) {
      setFieldError(loginError, "Digite um e-mail válido (nome@exemplo.com) ou um telefone com DDD.", loginInput);
      firstInvalid = loginInput;
    }

    if (!password) {
      setFieldError(passwordError, "Informe sua senha.", passwordInput);
      firstInvalid = firstInvalid || passwordInput;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Evita múltiplos cliques enquanto a API responde
    const submitButton = loginForm.querySelector('button[type="submit"]');
    setButtonLoading(submitButton, true, "Entrando…");

    try {
      const resposta = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, senha: password }),
      });

      const dados = await resposta.json().catch(() => ({}));

      if (!resposta.ok) {
        // A API já devolve uma mensagem adequada para 400/401/500
        showAlert(
          alertBox,
          dados.message || "Não foi possível entrar. Tente novamente.",
          "error",
          true
        );
        passwordInput.value = "";
        return;
      }

      // Login real: guarda o token (nunca a senha) para as próximas requisições
      localStorage.setItem("utilistoreToken", dados.token);
      localStorage.setItem("utilistoreCliente", JSON.stringify(dados.cliente));

      showAlert(alertBox, `Tudo certo, ${dados.cliente.nome}! Abrindo sua conta…`, "success");
      loginForm.reset();

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 800);
    } catch (erro) {
      // Falha de rede, API fora do ar, CORS bloqueado, etc.
      showAlert(
        alertBox,
        "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.",
        "error",
        true
      );
    } finally {
      setButtonLoading(submitButton, false);
    }
  });

  /* --------- Modal: Esqueci minha senha --------- */
  const forgotBtn = document.getElementById("forgotPasswordBtn");
  const forgotModalOverlay = document.getElementById("forgotModalOverlay");
  const closeForgotModalBtn = document.getElementById("closeForgotModal");
  const forgotForm = document.getElementById("forgotForm");
  const forgotEmailInput = document.getElementById("forgotEmail");
  const forgotEmailError = document.getElementById("forgotEmailError");
  const forgotAlertBox = document.getElementById("forgotAlertBox");

  function openForgotModal() {
    forgotModalOverlay.hidden = false;
    forgotEmailInput.focus();
  }

  function closeForgotModal() {
    forgotModalOverlay.hidden = true;
    forgotForm.reset();
    setFieldError(forgotEmailError, "", forgotEmailInput);
    hideAlert(forgotAlertBox);
    forgotBtn.focus(); // devolve o foco para quem abriu o modal
  }

  forgotBtn.addEventListener("click", openForgotModal);
  closeForgotModalBtn.addEventListener("click", closeForgotModal);

  // Fecha o modal ao clicar fora da caixa
  forgotModalOverlay.addEventListener("click", (event) => {
    if (event.target === forgotModalOverlay) {
      closeForgotModal();
    }
  });

  // Esc fecha; Tab fica preso dentro do modal enquanto ele está aberto
  forgotModalOverlay.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeForgotModal();
      return;
    }
    if (event.key !== "Tab") return;
    const focaveis = Array.from(
      forgotModalOverlay.querySelectorAll("button, input, [href], [tabindex]:not([tabindex='-1'])")
    ).filter((el) => !el.disabled && el.offsetParent !== null);
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    if (event.shiftKey && document.activeElement === primeiro) {
      event.preventDefault();
      ultimo.focus();
    } else if (!event.shiftKey && document.activeElement === ultimo) {
      event.preventDefault();
      primeiro.focus();
    }
  });

  // Envio do formulário de recuperação de senha
  forgotForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hideAlert(forgotAlertBox);
    setFieldError(forgotEmailError, "", forgotEmailInput);

    const email = forgotEmailInput.value.trim();

    if (!email) {
      setFieldError(forgotEmailError, "Informe seu e-mail.", forgotEmailInput);
      forgotEmailInput.focus();
      return;
    }

    if (!isValidEmail(email)) {
      setFieldError(forgotEmailError, "Digite um e-mail válido, como nome@exemplo.com.", forgotEmailInput);
      forgotEmailInput.focus();
      return;
    }

    // Simulação: a mensagem é neutra para não revelar se o e-mail tem conta
    showAlert(
      forgotAlertBox,
      "Se esse e-mail estiver cadastrado, você vai receber as instruções em alguns minutos. (Demonstração: nenhum e-mail é enviado.)",
      "success"
    );
  });
}

document.addEventListener("DOMContentLoaded", initLoginPage);
