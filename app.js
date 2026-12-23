const form = document.getElementById("solicitud-form");

if (form) {
  const emailInput = document.getElementById("correo");
  const semestreInput = document.getElementById("semestre");
  const suenoInput = document.getElementById("sueno");
  const transporteInput = document.getElementById("transporte");
  const notaInput = document.getElementById("nota");
  const statusBox = document.getElementById("estado-formulario");

  function setError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  function showStatus(type, text) {
    statusBox.className = `status-message ${type}`;
    statusBox.textContent = text;
    statusBox.hidden = false;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      setError(emailInput, "correo-error", "Ingresa tu correo. Ejemplo: nombre@comunidad.mx");
      firstInvalid = firstInvalid || emailInput;
    } else if (!emailPattern.test(email)) {
      setError(emailInput, "correo-error", "El correo no es válido. Verifica que incluya @ y un dominio.");
      firstInvalid = firstInvalid || emailInput;
    } else {
      setError(emailInput, "correo-error", "");
    }

    if (!semestreInput.value) {
      setError(semestreInput, "semestre-error", "Selecciona el semestre que cursas actualmente.");
      firstInvalid = firstInvalid || semestreInput;
    } else {
      setError(semestreInput, "semestre-error", "");
    }

    const suenoRaw = suenoInput.value.trim();
    const sueno = Number(suenoRaw);
    if (suenoRaw === "" || Number.isNaN(sueno) || sueno < 0 || sueno > 24) {
      setError(suenoInput, "sueno-error", "Escribe un número de horas entre 0 y 24.");
      firstInvalid = firstInvalid || suenoInput;
    } else {
      setError(suenoInput, "sueno-error", "");
    }

    const transporteRaw = transporteInput.value.trim();
    const transporte = Number(transporteRaw);
    if (transporteRaw === "" || Number.isNaN(transporte) || transporte < 0 || transporte > 600) {
      setError(transporteInput, "transporte-error", "Indica los minutos de traslado (entre 0 y 600).");
      firstInvalid = firstInvalid || transporteInput;
    } else {
      setError(transporteInput, "transporte-error", "");
    }

    const nota = notaInput.value.trim();
    if (!nota) {
      setError(notaInput, "nota-error", "Describe brevemente tus tareas o cómo te sientes hoy.");
      firstInvalid = firstInvalid || notaInput;
    } else {
      setError(notaInput, "nota-error", "");
    }

    if (firstInvalid) {
      showStatus(
        "error",
        "No se pudo enviar el registro. Revisa los campos marcados en rojo y vuelve a intentarlo."
      );
      firstInvalid.focus();
      return;
    }

    showStatus(
      "success",
      `Registro validado en modo demostración para ${email} (${semestreInput.value}, ${sueno} h de sueño, ${transporte} min de transporte). Aún no se envía a un servidor externo.`
    );
    form.reset();
    emailInput.focus();
  });
}
