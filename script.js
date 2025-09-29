// Rolagem suave ao clicar no menu
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
  
  // Formulário de feedback
  const form = document.getElementById("feedbackForm");
  const resposta = document.getElementById("resposta");
  
  form.addEventListener("submit", function(event) {
    event.preventDefault();
  
    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
  
    if (nome && mensagem) {
      resposta.textContent = `✅ Obrigado pelo feedback, ${nome}!`;
      resposta.style.color = "#b2ff59";
      form.reset();
    } else {
      resposta.textContent = "⚠️ Por favor, preencha todos os campos!";
      resposta.style.color = "#ffd54f";
    }
  });
  