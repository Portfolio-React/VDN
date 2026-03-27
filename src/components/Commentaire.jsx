import "./Commentaire.css";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import ListeCommentaires from "./ListeCommentaires";

function Commentaire({ id, pseudo, texte, supprimerCommentaire }) {
  // Changer format de date pour que le mois affiche en lettres
  const date = new Date(id).toLocaleDateString("fr-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return (
    <article className="Commentaire">
      <div>
        <span>{pseudo}</span>
        <span>{date}</span>
        <p>{texte}</p>
      </div>
      <IconButton
        onClick={() => supprimerCommentaire(id)}
        aria-label="delete"
        size="small"
        color="clr5"
      >
        <DeleteIcon fontSize="small" />
      </IconButton>
    </article>
  );
}

export default Commentaire;
