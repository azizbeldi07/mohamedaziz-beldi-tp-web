// CV / Portfolio : thème sombre/clair, retour en haut, barres animées, validation formulaire
const themeBtn = document.getElementById("theme-toggle");
const backToTopBtn = document.getElementById("back-to-top");
const contactForm = document.getElementById("contact-form");
const feedbackEl = document.getElementById("form-feedback");
const skillFills = document.querySelectorAll(".fill");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Mode clair" : "Mode sombre";
});

window.addEventListener("DOMContentLoaded", () => {
  skillFills.forEach((bar) => {
    bar.style.width = `${bar.dataset.level}%`;
  });
});

window.addEventListener("scroll", () => {
  backToTopBtn.classList.toggle("visible", window.scrollY > 250);
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    feedbackEl.textContent = "Veuillez remplir tous les champs.";
    feedbackEl.style.color = "#ef4444";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    feedbackEl.textContent = "Veuillez saisir une adresse e-mail valide.";
    feedbackEl.style.color = "#ef4444";
    return;
  }

  feedbackEl.textContent = "Merci ! Votre message a bien été validé.";
  feedbackEl.style.color = "#16a34a";
  contactForm.reset();
});
