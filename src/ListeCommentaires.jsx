import "./ListeCommentaires.css";
import Commentaire from "./Commentaire";

function ListeCommentaires({ commentaires, setCommentaires }) {
  return (
    <div className="ListeCommentaires">
      <h2>Commentaires</h2>

      {commentaires.map((commentaire) => (
        <Commentaire key={commentaire.id} {...commentaire} />
      ))}
    </div>
  );
}

export default ListeCommentaires;
