// Elementos usados nas interações da página.
const botaoMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
const botaoTema = document.getElementById("tema-toggle");

// Abre e fecha a navegação em telas pequenas.
botaoMenu.addEventListener("click", () => {
  const menuAberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", String(menuAberto));
  botaoMenu.setAttribute("aria-label", menuAberto ? "Fechar menu" : "Abrir menu");
});

// Fecha o menu depois que o visitante escolhe uma seção.
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
  });
});

// Alterna entre o tema escuro e o tema claro.
botaoTema.addEventListener("click", () => {
  const temaClaro = document.body.classList.toggle("claro");
  botaoTema.textContent = temaClaro ? "☾ Tema escuro" : "☼ Tema claro";
  botaoTema.setAttribute("aria-label", temaClaro ? "Ativar tema escuro" : "Ativar tema claro");
});

// Mostra o ano atual automaticamente no rodapé.
document.getElementById("ano").textContent = new Date().getFullYear();

// O formulário valida os dados e simula o envio, sem transmitir informações.
const formulario = document.getElementById("form-contato");
const feedback = document.getElementById("feedback");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nome || !email || !mensagem) {
    feedback.textContent = "Preencha nome, e-mail e mensagem.";
    feedback.className = "feedback erro";
    return;
  }

  if (!formatoEmail.test(email)) {
    feedback.textContent = "Digite um e-mail em formato válido.";
    feedback.className = "feedback erro";
    return;
  }

  feedback.textContent = "Mensagem enviada com sucesso! (simulação da atividade)";
  feedback.className = "feedback sucesso";
  formulario.reset();
});
