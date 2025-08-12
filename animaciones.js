window.addEventListener("scroll", animarNavbar);
window.addEventListener("scroll", animarIrA);
window.addEventListener("scroll", animarHistoria1);
window.addEventListener("scroll", animarHistoria2);
window.addEventListener("scroll", animarHistoria3);

function animarNavbar() {
  let navbar = document.querySelector(".navbar");
  if (window.scrollY > window.innerHeight * 0.2) {
    navbar.classList.add("color2");
  } else {
    navbar.classList.remove("color2");
  }
}

function animarIrA() {
  let iraHistoria = document.querySelector(".ira-historia");
  let iraJuego = document.querySelector(".ira-juego");
  if (window.scrollY > window.innerHeight * 0.5) {
    iraHistoria.classList.add("translateX");
    iraJuego.classList.add("translateX");
  } else {
    iraHistoria.classList.remove("translateX");
    iraJuego.classList.remove("translateX");
  }
}

function animarHistoria1() {
  let historia1Img = document.querySelector(".historia-1-img");
  let historia1Div = document.querySelector(".historia-1-div");
  if (window.scrollY > window.innerHeight * 0.1) {
    historia1Img.classList.add("translateX");
    historia1Div.classList.add("translateX");
  } else {
    historia1Img.classList.remove("translateX");
    historia1Div.classList.remove("translateX");
  }
}

function animarHistoria2() {
  let historia2Img = document.querySelector(".historia-2-img");
  let historia2Div = document.querySelector(".historia-2-div");
  if (window.scrollY > window.innerHeight * 0.6) {
    historia2Img.classList.add("translateX");
    historia2Div.classList.add("translateX");
  } else {
    historia2Img.classList.remove("translateX");
    historia2Div.classList.remove("translateX");
  }
}

function animarHistoria3() {
  let historia3Img = document.querySelector(".historia-3-img");
  let historia3Div = document.querySelector(".historia-3-div");
  if (window.scrollY > window.innerHeight * 1.2) {
    historia3Img.classList.add("translateX");
    historia3Div.classList.add("translateX");
  } else {
    historia3Img.classList.remove("translateX");
    historia3Div.classList.remove("translateX");
  }
}
