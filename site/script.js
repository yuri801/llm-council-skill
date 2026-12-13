/*
 * Configuration : remplacez ce numéro par le vôtre.
 * Format international, sans "+", sans espaces : ex. 33612345678 pour un numéro français 06 12 34 56 78.
 */
const WHATSAPP_NUMBER = "33600000000";

(function () {
  // Année courante dans le pied de page
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Chaque lien WhatsApp reçoit le numéro configuré et un message prérempli
  // (data-message). Sans JavaScript, les liens ouvrent quand même WhatsApp.
  const links = document.querySelectorAll('a[href^="https://wa.me/"]');
  links.forEach(function (link) {
    const message = link.dataset.message;
    const base = "https://wa.me/" + WHATSAPP_NUMBER;
    link.href = message ? base + "?text=" + encodeURIComponent(message) : base;
    link.target = "_blank";
    link.rel = "noopener";
  });

  // Fermer automatiquement les autres questions de la FAQ quand on en ouvre une
  const faqItems = document.querySelectorAll(".faq details");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });
})();
