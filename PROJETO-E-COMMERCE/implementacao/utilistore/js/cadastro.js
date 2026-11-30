/* ===========================================================
  CADASTRO.JS
  Cadastro real de clientes: envia os dados para a API UtiliStore
  (POST /api/clientes). As regras de validação são as mesmas da API
  (api-clientes/src/services/clienteService.js), para que a pessoa
  veja o erro antes de enviar. Depende de utils.js.
   =========================================================== */
const API_URL = "http://localhost:3000";

function initRegisterPage() {
  const form = document.getElementById("registerForm");
  const alertBox = document.getElementById("alertBox");
  const fields = {
    nome: document.getElementById("fullName"),
    cpf: document.getElementById("regCpf"),
    email: document.getElementById("regEmail"),
    telefone: document.getElementById("regPhone"),
    senha: document.getElementById("regPassword"),
    confirmarSenha: document.getElementById("confirmPassword")
  };
  const errors = {
    nome: document.getElementById("fullNameError"),
    cpf: document.getElementById("regCpfError"),
    email: document.getElementById("regEmailError"),
    telefone: document.getElementById("regPhoneError"),
    senha: document.getElementById("regPasswordError"),
    confirmarSenha: document.getElementById("confirmPasswordError")
  };
  const setError = (campo, mensagem) => setFieldError(errors[campo], mensagem, fields[campo]);

  document.querySelectorAll(".toggle-password[data-target]").forEach((button) => {
    button.addEventListener("click", () => togglePasswordVisibility(document.getElementById(button.dataset.target), button));
  });

  // Limpa o erro do campo assim que a pessoa volta a digitar
  Object.keys(fields).forEach((campo) => {
    fields[campo].addEventListener("input", () => setError(campo, ""));
  });

  // Máscaras: a pessoa pode digitar só números
  fields.cpf.addEventListener("input", () => {
    let v = onlyDigits(fields.cpf.value).slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    fields.cpf.value = v;
  });
  fields.telefone.addEventListener("input", () => {
    let v = onlyDigits(fields.telefone.value).slice(0, 11);
    if (v.length > 10) v = v.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    else if (v.length > 6) v = v.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    else if (v.length > 2) v = v.replace(/(\d{2})(\d+)/, "($1) $2");
    fields.telefone.value = v;
  });

  // Mensagem da API → campo certo. Ex.: "Este CPF já está cadastrado."
  function campoDaMensagemDaApi(mensagem) {
    const m = (mensagem || "").toLowerCase();
    if (m.includes("cpf")) return "cpf";
    if (m.includes("e-mail")) return "email";
    if (m.includes("telefone")) return "telefone";
    if (m.includes("senha")) return "senha";
    if (m.includes("nome")) return "nome";
    return null;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideAlert(alertBox);
    Object.keys(fields).forEach((campo) => setError(campo, ""));

    const dados = {
      nome: fields.nome.value.trim(),
      cpf: fields.cpf.value.trim(),
      email: fields.email.value.trim(),
      telefone: fields.telefone.value.trim(),
      senha: fields.senha.value.trim(),
      confirmarSenha: fields.confirmarSenha.value.trim()
    };
    const invalidos = [];
    const erro = (campo, mensagem) => { setError(campo, mensagem); invalidos.push(campo); };

    if (dados.nome.length < 3) erro("nome", "Informe seu nome completo.");
    if (!isValidCpf(dados.cpf)) erro("cpf", "Informe um CPF válido, com 11 números.");
    if (!isValidEmail(dados.email)) erro("email", "Digite um e-mail válido, como nome@exemplo.com.");
    if (!isValidPhone(dados.telefone)) erro("telefone", "Digite o celular com DDD, como (62) 99999-9999.");
    if (dados.senha.length < 8 || !/[A-Za-z]/.test(dados.senha) || !/\d/.test(dados.senha)) erro("senha", "Use ao menos 8 caracteres, com letras e números.");
    if (!dados.confirmarSenha) erro("confirmarSenha", "Confirme sua senha.");
    else if (dados.confirmarSenha !== dados.senha) erro("confirmarSenha", "As senhas não coincidem.");

    if (invalidos.length) {
      showAlert(alertBox, `Corrija ${invalidos.length === 1 ? "1 campo" : invalidos.length + " campos"} para continuar. As mensagens estão abaixo de cada campo.`, "error");
      fields[invalidos[0]].focus();
      return;
    }

    const botao = form.querySelector('button[type="submit"]');
    setButtonLoading(botao, true, "Criando conta…");
    try {
      const resposta = await fetch(`${API_URL}/api/clientes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: dados.nome,
          cpf: dados.cpf,
          email: dados.email,
          telefone: dados.telefone,
          senha: dados.senha
        })
      });
      const resultado = await resposta.json().catch(() => ({}));

      if (!resposta.ok) {
        const mensagem = resultado.message || "Não foi possível realizar o cadastro.";
        const campo = campoDaMensagemDaApi(mensagem);
        if (campo) {
          // Erro de um campo (duplicidade ou validação da API): mostra no próprio campo
          setError(campo, mensagem);
          showAlert(alertBox, "Revise o campo destacado para continuar.", "error");
          fields[campo].focus();
        } else {
          showAlert(alertBox, mensagem, "error", true);
        }
        return;
      }

      showAlert(alertBox, "Cadastro realizado com sucesso! Abrindo o login para você entrar…", "success", true);
      form.reset();
      setTimeout(() => { window.location.href = "index.html"; }, 1600);
    } catch (erroRequisicao) {
      showAlert(alertBox, "Não foi possível conectar à API. Verifique sua conexão ou se o servidor está iniciado.", "error", true);
    } finally {
      setButtonLoading(botao, false);
    }
  });
}

document.addEventListener("DOMContentLoaded", initRegisterPage);
