// ====== SCRIPT PRINCIPAL ======
// Tudo aqui roda só depois que o HTML for completamente carregado
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const botao = document.getElementById('toggle-theme');

  // ====== 1️⃣ Verifica se há um tema salvo no navegador ======
  const temaSalvo = localStorage.getItem('tema');

  if (temaSalvo === 'claro') {
    body.classList.add('modo-claro');
    botao.textContent = '🌙 Modo Escuro';
  } else {
    botao.textContent = '☀️ Modo Claro';
  }

  // ====== 2️⃣ Alterna o tema ao clicar no botão ======
  botao.addEventListener('click', () => {
    // Ativa o efeito de fade suave
    body.classList.add('fade');

    // Aguarda o início do fade antes de mudar o tema
    setTimeout(() => {
      const modoClaroAtivo = body.classList.toggle('modo-claro');

      if (modoClaroAtivo) {
        botao.textContent = '🌙 Modo Escuro';
        localStorage.setItem('tema', 'claro');
      } else {
        botao.textContent = '☀️ Modo Claro';
        localStorage.setItem('tema', 'escuro');
      }

      // Remove a classe fade após a transição (retorna opacidade normal)
      setTimeout(() => body.classList.remove('fade'), 200);
    }, 100);
  });

  // ====== 3️⃣ Mensagem no console (debug elegante) ======
  console.log(
    '✅ Site carregado com sucesso! Tema atual:',
    temaSalvo || 'escuro'
  );
  console.log('👋 Olá, João! Seu JavaScript está rodando perfeitamente 🚀');
});
