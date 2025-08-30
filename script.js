function envia() {
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const comentario = document.getElementById("comentario").value;
  const regexEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

  if (nome === "" || email === "" || comentario === "") {
    alert("[ERRO] Faltam informações");
    return;
  }
  if (!regexEmail.test(email)) {
    alert("Por favor, insira um e-mail válido no formato: usuario@dominio.com");
    email.focus();
    return;
  }
  if (nome.length > 0 || email.length > 0 || comentario.length > 0) {
    alert("Comentário enviado");
    return;
  }
}
