const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const exploreBtn = document.querySelector(".explore-btn");

exploreBtn.addEventListener("click", () => {
  alert("Welcome to Space 🚀");
});