function permitirDrop(e) {
  e.preventDefault();
}

function drag(e) {
  e.dataTransfer.setData("text", e.target.id);
}

function drop(e) {
  e.preventDefault();
  const piezaId = e.dataTransfer.getData("text");
  const pieza = document.getElementById(piezaId);
  if (!e.target.querySelector("img")) {
    e.target.textContent = "";
    e.target.appendChild(pieza);
    verificarRompecabezas();
  }
}

function verificarRompecabezas() {
  const cajas = document.querySelectorAll(".caja");
  let completo = true;
  let correcto = true;
  const ordenCorrecto = ["pieza2", "pieza1", "pieza3"];

  cajas.forEach((caja, i) => {
    const img = caja.querySelector("img");
    if (!img) {
      completo = false;
    } else if (img.id !== ordenCorrecto[i]) {
      correcto = false;
    }
  });

  const mensaje = document.getElementById("mensaje-rompecabezas");
  if (completo) {
    if (correcto) {
      mensaje.textContent = "Felicitaciones!! Puzzle correctamente resuelto";
    } else {
      mensaje.textContent = "Lo sentimos, Puzzle no resuelto. Prueba otra vez";
    }
    mensaje.style.display = "block";
  } else {
    mensaje.style.display = "none";
  }
}

//Reiniciar el juego
document.getElementById("reiniciar").addEventListener("click", function () {
  const piezasIniciales = document.getElementById("piezas-contenedor");
  const piezas = [
    document.getElementById("pieza1"),
    document.getElementById("pieza2"),
    document.getElementById("pieza3"),
  ];
  piezas.forEach((pieza) => {
    piezasIniciales.appendChild(pieza);
  });

  document.querySelectorAll(".caja").forEach((caja) => {
    caja.textContent = "Arrastre y suelte la imagen aquí";
  });

  document.getElementById("mensaje-rompecabezas").style.display = "none";
});
