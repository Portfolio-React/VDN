import "./AjoutCommentaire.css";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Bouton from "./Bouton";
import { useState } from "react";

function AjoutCommentaire({ commentaires, setCommentaires }) {
  const [pseudo, setPseudo] = useState("");
  const [champTexte, setChampTexte] = useState("");

  function ajouterCommentaire() {
    const pseudoUtilisateur = pseudo.trim();
    const texteCommentaire = champTexte.trim();

    // Ajouter visuel erreur ici.
    if (!texteCommentaire || !pseudoUtilisateur) return;

    setCommentaires([
      ...commentaires,
      {
        id: Date.now(),
        pseudo: pseudoUtilisateur,
        texte: texteCommentaire,
      },
    ]);
  }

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
