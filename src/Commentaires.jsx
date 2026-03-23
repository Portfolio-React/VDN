import "./Commentaires.css";
import AjoutCommentaire from "./AjoutCommentaire";
import ListeCommentaires from "./ListeCommentaires";

function Commentaires(props) {
  return (
    <div className="Commentaires">
      <ListeCommentaires />
      <AjoutCommentaire />
    </div>
  );
}

export default Commentaires;
