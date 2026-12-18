const feedback = document.getElementById("feedback");

async function enviarComando(comando) {
  feedback.textContent = "Enviando comando al servidor...";

  try {
    const respuesta = await fetch("/api/comando", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ comando })
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.mensaje || "Error al enviar el comando");
    }

    feedback.textContent = datos.mensaje;
  } catch (error) {
    feedback.textContent = "Error de comunicación con el servidor: " + error.message;
  }
}

document.querySelectorAll("[data-command]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-command]").forEach(b => {
      b.classList.remove("active");
    });

    btn.classList.add("active");
    enviarComando(btn.dataset.command);
  });
});

document.getElementById("stop").addEventListener("click", () => {
  document.querySelectorAll("[data-command]").forEach(b => {
    b.classList.remove("active");
  });

  enviarComando("detener");
});
