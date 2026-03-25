import "./Commentaires.css";
import { useEffect, useState } from "react";
import AjoutCommentaire from "./AjoutCommentaire";
import ListeCommentaires from "./ListeCommentaires";

function Commentaires(props) {
  const [commentaires, setCommentaires] = useState(
    () => JSON.parse(localStorage.getItem("commentaire")) || [],
  );

  // Sauvegarder les commentaires.
  useEffect(
    () => localStorage.setItem("commentaire", JSON.stringify(commentaires)),
    [commentaires],
  );
  return (
    <div className="Commentaires">
      <ListeCommentaires
        commentaires={commentaires}
        setCommentaires={setCommentaires}
      />
      <AjoutCommentaire
        commentaires={commentaires}
        setCommentaires={setCommentaires}
      />
    </div>
  );
}

export default Commentaires;
