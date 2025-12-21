document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const btnTheme = document.getElementById("toggle-theme");

  /* ===============================
        1. THEME SYSTEM
  =============================== */

  const temaSalvo = localStorage.getItem("tema");

  if (temaSalvo === "claro") {
    body.classList.add("modo-claro");
    btnTheme.textContent = "☀️";
  } else {
    btnTheme.textContent = "☾";
  }

  btnTheme.addEventListener("click", () => {
    const claro = body.classList.toggle("modo-claro");
    btnTheme.textContent = claro ? "☀️" : "☾";
    localStorage.setItem("tema", claro ? "claro" : "escuro");
  });

  /* ===============================
        2. REVEAL ON SCROLL
  =============================== */

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  /* ===============================
        3. TOAST SYSTEM
  =============================== */
  function spawnToast(msg, type = "success") {
    const toast = document.createElement("div");

    toast.className = `toast ${type}`;
    toast.textContent = msg;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 50);

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  /* ===============================
        4. FORM + API INTEGRATION
  =============================== */

  const form = document.getElementById("feedback-form");
  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const mensagem = document.getElementById("mensagem");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const btn = form.querySelector("button");
    const originalText = btn.textContent;

    btn.disabled = true;
    btn.textContent = "Enviando...";

    try {
      const resp = await fetch("http://localhost:5209/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome.value,
          email: email.value,
          mensagem: mensagem.value,
        }),
      });

      if (!resp.ok) throw new Error("Erro ao enviar");

      spawnToast("Feedback enviado com sucesso!", "success");

      form.reset();
    } catch (err) {
      spawnToast("Erro ao enviar. Verifique a API.", "error");
    }

    btn.disabled = false;
    btn.textContent = originalText;
  });
});
