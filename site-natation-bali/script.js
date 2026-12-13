/*
 * Configuration : remplacez ce numéro par celui de la coach.
 * Format international, sans "+", sans espaces : ex. 6281234567890 (Indonésie : indicatif 62).
 */
const WHATSAPP_NUMBER = "6281234567890";

(function () {
  const base = "https://wa.me/" + WHATSAPP_NUMBER;

  // Année courante dans le pied de page
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Liens WhatsApp : numéro configuré + message prérempli (data-message)
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (link) {
    const message = link.dataset.message;
    link.href = message ? base + "?text=" + encodeURIComponent(message) : base;
    link.target = "_blank";
    link.rel = "noopener";
  });

  // Boutons « Réserver » des tarifs : pré-sélectionne le type de séance dans le formulaire
  const typeSelect = document.getElementById("type");
  document.querySelectorAll("[data-pick]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const wanted = btn.dataset.pick;
      if (!typeSelect) return;
      const match = Array.from(typeSelect.options).find(function (o) {
        return o.value && wanted.toLowerCase().indexOf(o.value.toLowerCase().split(" ")[0]) !== -1;
      });
      if (match) typeSelect.value = match.value;
    });
  });

  // Formulaire : construit le message et l'envoie sur WhatsApp
  const form = document.getElementById("booking-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const dateValue = data.get("date");
      const dateText = dateValue
        ? new Date(dateValue + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
        : "";

      const lines = [
        "Bonjour, je souhaite réserver une séance.",
        "",
        "Nom : " + (data.get("name") || ""),
        "Séance : " + (data.get("type") || ""),
        "Niveau : " + (data.get("level") || "non précisé"),
        "Date : " + dateText,
        "Heure : " + (data.get("time") || ""),
        "Lieu à Bali : " + (data.get("place") || ""),
      ];
      const notes = (data.get("notes") || "").trim();
      if (notes) lines.push("", "Précisions : " + notes);

      window.open(base + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }
})();
