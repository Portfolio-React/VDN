/*
 * Composant permettant d'ajouter un commentaire.
 * Gère les champs de saisie (pseudo + texte) et l'ajout dans la liste.
 */

import "./AjoutCommentaire.css";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Bouton from "./Bouton";
import { useState } from "react";

function AjoutCommentaire({ commentaires, setCommentaires }) {
  // Variables locales pour stocker les valeurs des champs.
  const [pseudo, setPseudo] = useState("");
  const [champTexte, setChampTexte] = useState("");

  /*
   * Ajoute un commentaire à la liste
   * - Nettoie les entrées utilisateur (trim).
   * - Empêche l'ajout si un champ est vide.
   */
  function ajouterCommentaire() {
    const pseudoUtilisateur = pseudo.trim();
    const texteCommentaire = champTexte.trim();

    // Validation des champs obligatoires.
    if (!texteCommentaire || !pseudoUtilisateur) return;

    // Ajout du nouveau commentaire sans modifier l'état existant.
    setCommentaires([
      ...commentaires,
      {
        id: Date.now(), // Identifiant unique basé sur le timestamp.
        pseudo: pseudoUtilisateur,
        texte: texteCommentaire,
      },
    ]);
  }

  /*
   * Gère la soumission du formulaire.
   * - Empêche le rechargement de la page.
   * - Appelle la fonction d'ajout.
   * - Réinitialise les champs.
   */
  function gererAjoutCommentaire(evt) {
    evt.preventDefault();
    ajouterCommentaire();
    setPseudo("");
    setChampTexte("");
  }

  return (
    <section className="AjoutCommentaire">
      <h2>Donnez nous votre avis</h2>

      <Box
        component="form"
        noValidate
        autoComplete="off"
        onSubmit={gererAjoutCommentaire}
      >
        <div className="input-pseudo">
          <TextField
            size="small"
            required
            label="Pseudo"
            value={pseudo}
            onChange={(evt) => setPseudo(evt.target.value)}
          />
        </div>

        <div className="input-commentaire">
          <TextField
            required
            multiline
            rows={4}
            label="Commentaire"
            value={champTexte}
            onChange={(evt) => setChampTexte(evt.target.value)}
          />
        </div>

        <Bouton
          className="btn-soumettre"
          texte="Partager"
          onClick={gererAjoutCommentaire}
        />
      </Box>
    </section>
  );
}

export default AjoutCommentaire;
