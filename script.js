
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
  nav.classList.toggle("active");

  menu.textContent = nav.classList.contains("active")
    ? "✕"
    : "☰";
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menu.textContent = "☰";
  });
});

// Smooth section entrance animation
const sections = document.querySelectorAll(
  ".hero-text, .hero-picture, .about-image, .about-text, .plant-card, .gallery-grid img"
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(25px)";
  section.style.transition = "opacity .8s ease, transform .8s ease";
  observer.observe(section);
});
