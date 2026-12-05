/* =================================
   MUNDO MOTOR - FUNCIONES INICIALES
================================= */

// Reloj con horario de Argentina
function actualizarReloj() {
  const reloj = document.getElementById("reloj");

  if (!reloj) return;

  const ahora = new Date();

  reloj.textContent = ahora.toLocaleString("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
    dateStyle: "short",
    timeStyle: "medium"
  });
}

// Actualizar el reloj cada segundo
actualizarReloj();
setInterval(actualizarReloj, 1000);


// Desplazamiento suave al tocar los enlaces del menú
document.querySelectorAll('nav a[href^="#"]').forEach(enlace => {
  enlace.addEventListener("click", function(evento) {
    const destino = document.querySelector(
      this.getAttribute("href")
    );

    if (destino) {
      evento.preventDefault();

      destino.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// Mostrar el año actual en elementos que tengan esta clase
document.querySelectorAll(".anio-actual").forEach(elemento => {
  elemento.textContent = new Date().getFullYear();
});

console.log("Mundo Motor: funciones iniciales cargadas.");
