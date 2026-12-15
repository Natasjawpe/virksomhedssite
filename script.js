// Finder burgermenuens knap
const menuButton = document.querySelector(".menu-button");

// Finder selve listen med menupunkterne
const navMenu = document.querySelector(".nav-menu");

// Finder krydset, der lukker menuen
const closeButton = document.querySelector(".close-menu");

// Lytter efter klik på burgermenuen
menuButton.addEventListener("click", function () {
  // Åbner eller lukker menuen
  navMenu.classList.toggle("active");

  // Undersøger om menuen er åben
  const isOpen = navMenu.classList.contains("active");

  // Opdaterer knappens tilstand
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Lytter efter klik på krydset
closeButton.addEventListener("click", function () {
  // Lukker menuen
  navMenu.classList.remove("active");

  // Opdaterer knappens tilstand
  menuButton.setAttribute("aria-expanded", "false");
});
