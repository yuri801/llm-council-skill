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

  // Boutons « Réserver » des tarifs : pré-sélectionne la formule dans le formulaire
  const formulaSelect = document.getElementById("formula");
  document.querySelectorAll("[data-pick]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (formulaSelect) formulaSelect.value = btn.dataset.pick;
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
        : "à convenir";

      const lines = [
        "Bonjour, je souhaite réserver une séance à domicile.",
        "",
        "Nom : " + (data.get("name") || ""),
        "Formule : " + (data.get("formula") || ""),
        "Type de cours : " + (data.get("type") || ""),
        "Niveau : " + (data.get("level") || "non précisé"),
        "Date de début : " + dateText,
        "Adresse / zone à Bali : " + (data.get("place") || ""),
      ];
      const notes = (data.get("notes") || "").trim();
      if (notes) lines.push("", "Précisions : " + notes);

      window.open(base + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }
})();
