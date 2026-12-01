export const formAjout = document.getElementById("form-ajout");

const champNom = document.getElementById("nom");
const erreurNom = document.getElementById("erreur-nom");

export function verifierNom() {
  erreurNom.textContent = "";

  const nom = champNom.value.trim();

  if (nom === "") {
    erreurNom.textContent = "Le nom est obligatoire.";
    return null;
  }

  return nom;
}