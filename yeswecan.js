// Elementos del DOM
const estadoTexto = document.getElementById("estadoTexto");
const imagen = document.getElementById("imagen");
const areaTexto = document.getElementById("areaTexto");
const favicon = document.getElementById("favicon");

// Botones
const feliz = document.getElementById("feliz");
const triste = document.getElementById("triste");
const enfadado = document.getElementById("enfadado");
const relajado = document.getElementById("relajado");
const reiniciar = document.getElementById("reiniciar");

// Estados y sus propiedades
const emociones = {
  feliz: {
    texto: "HOY ES MI DÍA 🐶",
    img: "img/pexels-svetozar-milashevich-99573-1490908.jpg", // perro
    clase: "feliz",
    icono: "img/pexels-svetozar-milashevich-99573-1490908.jpg"
  },
  triste: {
    texto: "HOY ME SIENTO MAL... 🐾",
    img: "img/pexels-vatius-127027.jpg", // gato
    clase: "triste",
    icono: "img/pexels-vatius-127027.jpg"
  },
  enfadado: {
    texto: "HA SIDO UN DÍA FATAL 😾",
    img: "img/pexels-sami-aksu-48867324-9820722.jpg",
    clase: "enfadado",
    icono: "img/pexels-sami-aksu-48867324-9820722.jpg"
  },
  relajado: {
    texto: "HOY ES UN DÍA CHILL😌",
    img: "img/pexels-pixabay-163602.jpg",
    clase: "relajado",
    icono: "img/pexels-pixabay-163602.jpg"
  }
};

// Función para cambiar el estado
function cambiarEstado(estado) {
  const e = emociones[estado];
  if (!e) return;

  estadoTexto.textContent = e.texto;
  areaTexto.className = "texto " + e.clase;

  // efecto de opacidad
  imagen.style.opacity = 0;
  setTimeout(() => {
    imagen.src = e.img;
    imagen.style.opacity = 1;
  }, 300);

  favicon.href = e.icono;

  // guardar en localStorage
  localStorage.setItem("estado", estado);
}

// Función para reiniciar
function reiniciarEstado() {
  areaTexto.className = "texto";
  estadoTexto.textContent = "¿Cómo te sientes hoy?";
  imagen.style.opacity = 0;
  setTimeout(() => {
    imagen.src = "img/pexels-sabrini-1307503.jpg";
    imagen.style.opacity = 1;
  }, 300);

  favicon.href = "img/telarana.png";
  localStorage.removeItem("estado");
}

// Eventos
feliz.addEventListener("click", () => cambiarEstado("feliz"));
triste.addEventListener("click", () => cambiarEstado("triste"));
enfadado.addEventListener("click", () => cambiarEstado("enfadado"));
relajado.addEventListener("click", () => cambiarEstado("relajado"));
reiniciar.addEventListener("click", reiniciarEstado);

// Restaurar el último estado si existe
window.addEventListener("load", () => {
  const guardado = localStorage.getItem("estado");
  if (guardado && emociones[guardado]) {
    cambiarEstado(guardado);
  }
});