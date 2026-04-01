import "./ListeCommentaires.css";
import Commentaire from "./Commentaire";
import {
  trierCommentairesAlphabetique,
  trierCommentairesParDate,
} from "../code/utils";
import Bouton from "./Bouton";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

function ListeCommentaires({ commentaires, setCommentaires }) {
  // Garder une copie de l'ordre initial pour le reset
  const [commentairesInitiaux] = useState([...commentaires]);

  // États pour le toggle des tris
  const [triNom, setTriNom] = useState("original"); // original / asc / desc
  const [triDate, setTriDate] = useState("original"); // original / recents / anciens

  function supprimerCommentaire(id) {
    setCommentaires((commentairesActuelles) =>
      commentairesActuelles.filter((commentaire) => commentaire.id !== id),
    );
  }

  // Toggle tri par nom
  function toggleTriNom() {
    let nouvelOrdre;
    if (triNom === "original") {
      nouvelOrdre = "asc";
      setCommentaires(trierCommentairesAlphabetique(commentaires, "asc"));
    } else if (triNom === "asc") {
      nouvelOrdre = "desc";
      setCommentaires(trierCommentairesAlphabetique(commentaires, "desc"));
    } else {
      nouvelOrdre = "original";
      setCommentaires([...commentairesInitiaux]);
    }
    setTriNom(nouvelOrdre);
    // Réinitialiser le tri par date
    setTriDate("original");
  }

  // Toggle tri par date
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
    // Réinitialiser le tri par nom
    setTriNom("original");
  }

  return (
    <div className="ListeCommentaires">
      <h2>Commentaires</h2>
      <div>
        <Bouton texte="A → Z" onClick={toggleTriNom}></Bouton>
        <Bouton texte="Date" onClick={toggleTriDate} />
      </div>
      <AnimatePresence>
        {commentaires.map((commentaire) => (
          <Commentaire
            key={commentaire.id}
            {...commentaire}
            supprimerCommentaire={supprimerCommentaire}
          />
        ))}
      </AnimatePresence>
      <p>Fin de la liste de commentaire</p>
    </div>
  );
}

export default ListeCommentaires;
