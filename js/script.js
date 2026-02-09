// Inicialização do AOS (Animações)
AOS.init({
  duration: 1000,
  once: true,
  easing: "ease-out-back",
});

// Navbar Interativa
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    nav.style.padding = "10px 0";
  } else {
    nav.style.padding = "20px 0";
  }
});

// Scroll Suave
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});
