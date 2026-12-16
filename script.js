// ===== Forum 2026 – scripts =====

// FOR-4 : Formulaire de contact (Zahoua)
// À compléter : vérification des champs et message de confirmation

// ===== FOR-4 : Contact (Zahoua) =====

const formulaire = document.getElementById("formulaire-contact");

formulaire.addEventListener("submit", function(event) {

  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const erreur = document.getElementById("erreur");
  const confirmation = document.getElementById("confirmation");

  erreur.textContent = "";
  confirmation.textContent = "";

  if (nom === "" || email === "" || message === "") {

    erreur.textContent = "Veuillez remplir tous les champs.";

  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

    erreur.textContent = "Adresse e-mail invalide.";

  } else {

    confirmation.textContent = "Votre message a bien été envoyé";
    formulaire.reset();

  }
});
