// script.js - versão final com todas as interações integradas

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Elementos principais ---------- */
  const body = document.body;
  const btnTheme = document.getElementById('toggle-theme');
  const typeEl = document.querySelector('.typewriter-text');

  /* ---------- TEMA: restaurar preferência ---------- */
  const temaSalvo = localStorage.getItem('tema');
  if (temaSalvo === 'claro') {
    body.classList.add('modo-claro');
    btnTheme.textContent = '☀️ Modo Claro';
    btnTheme.setAttribute('aria-pressed', 'true');
  } else {
    btnTheme.textContent = '☾';
    btnTheme.setAttribute('aria-pressed', 'false');
  }

  /* ---------- Alternância de tema com fade ---------- */
  btnTheme.addEventListener('click', () => {
    body.classList.add('fade');
    setTimeout(() => {
      const ativado = body.classList.toggle('modo-claro');
      if (ativado) {
        btnTheme.textContent = '☀️ Modo Claro';
        btnTheme.setAttribute('aria-pressed', 'true');
        localStorage.setItem('tema', 'claro');
      } else {
        btnTheme.textContent = '☾';
        btnTheme.setAttribute('aria-pressed', 'false');
        localStorage.setItem('tema', 'escuro');
      }
      setTimeout(() => body.classList.remove('fade'), 220);
    }, 90);
  });

  /* ---------- SCROLL REVEAL ---------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  // 🔥 A LINHA QUE FALTAVA AQUI:
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  /* ---------- TYPEWRITER ---------- */
  if (typeEl) {
    const fullText = typeEl.textContent.trim();
    typeEl.textContent = '';
    let idx = 0;

    function typeTick() {
      if (idx <= fullText.length) {
        typeEl.textContent = fullText.slice(0, idx);
        idx++;
        setTimeout(typeTick, 90);
      }
    }
    setTimeout(typeTick, 400);
  }

  /* ---------- FORM + BACKEND ---------- */
  const form = document.getElementById("feedbackForm");
  const status = document.getElementById("status");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensagem = document.getElementById("mensagem").value.trim();

      if (!nome || !email || !mensagem) {
        status.textContent = "Preencha todos os campos.";
        status.style.color = "red";
        return;
      }

      status.textContent = "Enviando...";
      status.style.color = "white";

      try {
        const response = await fetch("http://localhost:5209/api/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome, email, mensagem })
        });

        if (!response.ok) throw new Error("Erro no servidor");

        status.textContent = "Mensagem enviada com sucesso!";
        status.style.color = "lightgreen";
        form.reset();

      } catch (err) {
        console.error(err);
        status.textContent = "Erro ao enviar. Tente novamente.";
        status.style.color = "red";
      }
    });
  }

  console.log('✅ Projeto carregado. Tema:', temaSalvo || 'escuro');
});
