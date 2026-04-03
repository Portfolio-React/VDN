/*
 * Composant ListeCommentaires
 * Affiche une liste de commentaires avec possibilité de tri par nom ou date
 * et suppression de commentaire.
 */

import "./ListeCommentaires.css";
import Commentaire from "./Commentaire";
import {
  trierCommentairesAlphabetique,
  trierCommentairesParDate,
} from "../code/utils";
import Bouton from "./Bouton";
import { useState } from "react";
import { AnimatePresence } from "motion/react";

function ListeCommentaires({ commentaires, setCommentaires }) {
  // On conserve la liste initiale pour pouvoir revenir à l'état original après tri.
  const [commentairesInitiaux] = useState([...commentaires]);

  // États pour le toggle des tris.
  const [triNom, setTriNom] = useState("original"); // original / asc / desc.
  const [triDate, setTriDate] = useState("original"); // original / recents / anciens.

  /*
   * Supprime un commentaire par son ID.
   */
  function supprimerCommentaire(id) {
    setCommentaires((commentairesActuelles) =>
      commentairesActuelles.filter((commentaire) => commentaire.id !== id),
    );
  }

  /*
   * Toggle du tri par nom.
   * - original -> A → Z
   * - asc -> Z → A
   * - desc -> retour à l'original
   */
  function toggleTriNom() {
    let nouvelOrdre;
    if (triNom === "original") {
      nouvelOrdre = "asc";
      setCommentaires(trierCommentairesAlphabetique(commentaires));
    } else if (triNom === "asc") {
      nouvelOrdre = "desc";
      setCommentaires(trierCommentairesAlphabetique(commentaires).reverse());
    } else {
      nouvelOrdre = "original";
      setCommentaires([...commentairesInitiaux]);
    }
    setTriNom(nouvelOrdre);
    setTriDate("original"); // réinitialise l'autre tri.
  }

  /*
   * Toggle du tri par date.
   * - original -> plus récents
   * - recents -> plus anciens
   * - anciens -> retour à l'original
   */
  function toggleTriDate() {
    let nouvelOrdre;
    if (triDate === "original") {
      nouvelOrdre = "recents";
      setCommentaires(trierCommentairesParDate(commentaires, "desc"));
    } else if (triDate === "recents") {
      nouvelOrdre = "anciens";
      setCommentaires(trierCommentairesParDate(commentaires, "asc"));
    } else {
      nouvelOrdre = "original";
      setCommentaires([...commentairesInitiaux]);
    }
    setTriDate(nouvelOrdre);
    setTriNom("original"); // réinitialise l'autre tri.
  }

  return (
    <div className="ListeCommentaires">
      <h2>Commentaires</h2>

      {/* Boutons de tri */}
      <div className="boutons-tri">
        <Bouton texte="A → Z" onClick={toggleTriNom} />
        <Bouton texte="Date" onClick={toggleTriDate} />
      </div>

      {/* Liste des commentaires avec animations */}
      <AnimatePresence>
        {commentaires.map((commentaire) => (
          <Commentaire
            key={commentaire.id}
            {...commentaire}
            supprimerCommentaire={supprimerCommentaire}
          />
        ))}
      </AnimatePresence>

      <p className="fin-liste">Fin de la liste de commentaires</p>
    </div>
  );
}

export default ListeCommentaires;
