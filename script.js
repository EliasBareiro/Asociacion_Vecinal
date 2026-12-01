const menuToggle = document.querySelector(".header__menu-toggle");
const headerContainer = menuToggle.closest(".header__contenedor");
const headerPanel = document.getElementById(menuToggle.getAttribute("aria-controls"));

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  headerContainer.classList.toggle("header__contenedor--menu-abierto", isOpen);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

headerPanel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const heroImagePaths = [
  "assets/actividades/IMG_20150228_131153.jpg",
  "assets/actividades/mral%20(11).JPG",
  "assets/actividades/mral%20(7).JPG",
  "assets/actividades/mural%20(12).JPG",
  "assets/actividades/mural%20(9).JPG",
  "assets/actividades/murall%20(11).JPG",
  "assets/actividades/murall%20(16).JPG",
  "assets/actividades/P2280008.JPG",
  "assets/actividades/P2280052.JPG",
  "assets/actividades/P2280062.JPG",
  "assets/actividades/P2280063.JPG",
  "assets/actividades/P2280064.JPG",
  "assets/actividades/P2280072.JPG",
  "assets/actividades/P2280074.JPG",
  "assets/actividades/P2280077.JPG",
  "assets/actividades/P2280079.JPG",
  "assets/actividades/P2280115.JPG"
];
const heroCarousel = document.querySelector(".hero__carrusel");

if (heroCarousel) {
  const secondsPerSlide = 6;
  const carouselDuration = heroImagePaths.length * secondsPerSlide;
  heroCarousel.style.setProperty("--hero-carousel-duration", `${carouselDuration}s`);

  heroImagePaths.forEach((source, index) => {
    const slide = document.createElement("div");
    const image = document.createElement("img");
    const delay = carouselDuration - index * secondsPerSlide - 0.02;

    slide.className = "hero__diapositiva";
    slide.style.setProperty("--hero-slide-delay", `-${delay}s`);
    image.src = source;
    image.alt = "";
    image.decoding = "async";
    image.loading = index === 0 ? "eager" : "lazy";
    slide.append(image);
    heroCarousel.append(slide);
  });
}
