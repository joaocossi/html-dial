// script.js - versão final com todas as interações integradas

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Elementos principais ---------- */
  const body = document.body;
  const btnTheme = document.getElementById('toggle-theme');
  const typeEl = document.querySelector('.typewriter-text');

  /* ---------- TEMA: restaura preferencia ---------- */
  const temaSalvo = localStorage.getItem('tema');
  if (temaSalvo === 'claro') {
    body.classList.add('modo-claro');
    btnTheme.textContent = '☀️ Modo Claro';
    btnTheme.setAttribute('aria-pressed', 'true');
  } else {
    btnTheme.textContent = '☾';
    btnTheme.setAttribute('aria-pressed', 'false');
  }

  /* ---------- Alternância de tema com pequeno fade ---------- */
  btnTheme.addEventListener('click', () => {
    // animação sutil: reduzir opacidade antes e restaurar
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

  /* ---------- SCROLL REVEAL com IntersectionObserver ---------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // se quiser que revele apenas uma vez, desconecta:
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  /* ---------- TYPEWRITER (efeito de digitação genérico) ---------- */
  // texto a ser digitado (pega o conteúdo inicial)
  const fullText = typeEl.textContent.trim();
  typeEl.textContent = ''; // limpa para o efeito
  let idx = 0;
  function typeTick() {
    if (idx <= fullText.length) {
      typeEl.textContent = fullText.slice(0, idx);
      idx++;
      setTimeout(typeTick, 90); // velocidade do tipo
    } else {
      // opcional: manter cursor por um tempo e depois parar
    }
  }
  // inicia com um leve atraso
  setTimeout(typeTick, 400);

  /* ---------- FORM: validação simples antes de enviar ---------- */
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      // validação simples: campos não vazios (HTML já faz, mas reforça)
      const nome = form.querySelector('input[name="nome"]').value.trim();
      const email = form.querySelector('input[name="email"]').value.trim();
      const msg = form.querySelector('textarea[name="mensagem"]').value.trim();
      if (!nome || !email || !msg) {
        e.preventDefault();
        alert('Por favor, preencha todos os campos antes de enviar.');
        return;
      }
      // se quiser, adicionar feedback visual (substituir botão por "Enviando...")
      btn = form.querySelector('.btn');
      if (btn) {
        btn.textContent = 'Enviando…';
        btn.disabled = true;
      }
      // deixe o envio seguir (usando FormSubmit) — se quiser testar sem enviar, use e.preventDefault()
    });
  }

  /* ---------- Mensagens de debug/boas-vindas no console ---------- */
  console.log('✅ Projeto carregado. Tema:', temaSalvo || 'escuro');
});
