document.getElementById("form-demografico").addEventListener("submit", function (e) {
  e.preventDefault();

  const curp = document.getElementById("curp").value.trim();
  const email = document.getElementById("email").value.trim();
  const captcha = document.getElementById("captcha").value.trim();

  if (captcha === "7") {
    document.getElementById("curp-out").textContent = curp;
    document.getElementById("email-out").textContent = email;

    document.getElementById("datos-solicitante").classList.remove("oculto");
    document.getElementById("form-demografico").classList.add("oculto");
  } else {
    alert("Captcha incorrecto. Intenta de nuevo.");
  }
});

function mostrarCuestionario() {
  document.getElementById("cuestionario").classList.remove("oculto");
  window.scrollTo({ top: document.getElementById("cuestionario").offsetTop, behavior: "smooth" });
}