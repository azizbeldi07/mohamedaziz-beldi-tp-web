// Restaurant Dar Zmen : menu hamburger mobile et validation de réservation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const resForm = document.getElementById("reservation-form");
const resFeedback = document.getElementById("res-feedback");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

resForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("guest-name").value.trim();
  const date = document.getElementById("res-date").value;
  const guests = Number(document.getElementById("guests").value);

  if (!name || !date || !guests || guests < 1) {
    resFeedback.textContent = "Veuillez remplir correctement le nom, la date et le nombre de personnes.";
    resFeedback.style.color = "#dc2626";
    return;
  }

  resFeedback.textContent = `Merci ${name} ! Votre table pour ${guests} personne(s) le ${date} est enregistrée.`;
  resFeedback.style.color = "#15803d";
  resForm.reset();
});
