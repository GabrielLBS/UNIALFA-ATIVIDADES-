/* ===========================================================
  UTILS.JS
  Funções auxiliares compartilhadas entre as páginas (login,
  cadastro, etc). Nenhuma lógica de página específica aqui.
   =========================================================== */

// Exibe uma mensagem dentro de uma caixa de alerta (sucesso ou erro).
// Erro usa role="alert" (leitor de tela anuncia na hora); sucesso usa role="status".
// Com focus = true, o foco vai para a caixa (útil quando o erro não é de um campo).
function showAlert(boxElement, message, type, focus) {
  if (!boxElement) return;
  boxElement.setAttribute("role", type === "error" ? "alert" : "status");
  boxElement.textContent = message;
  boxElement.className = "alert " + type; // "success" ou "error"
  boxElement.hidden = false;
  if (focus) boxElement.focus();
}

// Esconde a caixa de alerta
function hideAlert(boxElement) {
  if (!boxElement) return;
  boxElement.hidden = true;
  boxElement.textContent = "";
}

// Mantém só os números de um texto (CPF, telefone)
function onlyDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

// Valida um formato simples de e-mail
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Telefone com DDD: 10 ou 11 números (mesma regra da API)
function isValidPhone(phone) {
  const digits = onlyDigits(phone);
  return digits.length === 10 || digits.length === 11;
}

// CPF com dígitos verificadores (mesma regra da API em clienteService.js)
function isValidCpf(cpf) {
  const c = onlyDigits(cpf);
  if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
  let soma = 0;
  for (let i = 0; i < 9; i++) soma += Number(c[i]) * (10 - i);
  let digito = (soma * 10) % 11;
  if (digito === 10) digito = 0;
  if (digito !== Number(c[9])) return false;
  soma = 0;
  for (let i = 0; i < 10; i++) soma += Number(c[i]) * (11 - i);
  digito = (soma * 10) % 11;
  if (digito === 10) digito = 0;
  return digito === Number(c[10]);
}

// Mostra uma mensagem de erro abaixo de um campo específico.
// Se o campo for informado, marca aria-invalid e destaca a borda.
function setFieldError(errorElement, message, inputElement) {
  if (errorElement) errorElement.textContent = message || "";
  if (inputElement) {
    if (message) inputElement.setAttribute("aria-invalid", "true");
    else inputElement.removeAttribute("aria-invalid");
    const box = inputElement.closest(".input-with-icon");
    if (box) box.classList.toggle("is-invalid", !!message);
  }
}

// Alterna a visibilidade de um campo de senha (mostrar/esconder)
function togglePasswordVisibility(inputElement, buttonElement) {
  if (!inputElement || !buttonElement) return;
  const isHidden = inputElement.type === "password";
  inputElement.type = isHidden ? "text" : "password";
  buttonElement.innerHTML = isHidden
    ? '<i class="bx bx-hide" aria-hidden="true"></i>'
    : '<i class="bx bx-show" aria-hidden="true"></i>';
  buttonElement.setAttribute("aria-label", isHidden ? "Esconder senha" : "Mostrar senha");
  buttonElement.setAttribute("aria-pressed", isHidden ? "true" : "false");
}

// Estado de carregamento de um botão (evita duplo envio e avisa o leitor de tela)
function setButtonLoading(button, loading, loadingText) {
  if (!button) return;
  if (loading) {
    button.dataset.label = button.textContent;
    button.textContent = loadingText;
  } else if (button.dataset.label) {
    button.textContent = button.dataset.label;
  }
  button.disabled = loading;
  button.setAttribute("aria-busy", loading ? "true" : "false");
}
