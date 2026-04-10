// =============================================
// main.js - Lógica principal de la página
// =============================================

// --- Menú móvil ---
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// --- Dropdown desktop ---
const dropdownBtn = document.getElementById("dropdown-btn");
const dropdownMenu = document.getElementById("dropdown-menu");

dropdownBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdownMenu.classList.toggle("hidden");
});

document.addEventListener("click", () => {
  dropdownMenu.classList.add("hidden");
});

// --- Carrusel ---
const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".carousel-dot");
let current = 0;
let autoPlay;

function goToSlide(index) {
  slides[current].classList.remove("opacity-100");
  slides[current].classList.add("opacity-0");
  dots[current].classList.remove("bg-white");
  dots[current].classList.add("bg-white/50");

  current = (index + slides.length) % slides.length;

  slides[current].classList.remove("opacity-0");
  slides[current].classList.add("opacity-100");
  dots[current].classList.remove("bg-white/50");
  dots[current].classList.add("bg-white");
}

document.getElementById("prev-btn").addEventListener("click", () => {
  goToSlide(current - 1);
  resetAutoPlay();
});

document.getElementById("next-btn").addEventListener("click", () => {
  goToSlide(current + 1);
  resetAutoPlay();
});

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    goToSlide(i);
    resetAutoPlay();
  });
});

function startAutoPlay() {
  autoPlay = setInterval(() => goToSlide(current + 1), 4000);
}

function resetAutoPlay() {
  clearInterval(autoPlay);
  startAutoPlay();
}

startAutoPlay();
