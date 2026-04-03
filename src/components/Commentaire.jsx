import "./Commentaire.css";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import { motion } from "framer-motion";

function Commentaire({ id, pseudo, texte, supprimerCommentaire }) {
  const date = new Date(id).toLocaleDateString("fr-CA", {
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
  return (
    <motion.article
      className="Commentaire"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.3,
        scale: { type: "spring", bounce: 0.2 },
      }}
    >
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
    </motion.article>
  );
}

export default Commentaire;
