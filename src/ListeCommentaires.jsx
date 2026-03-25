import "./ListeCommentaires.css";
import Commentaire from "./Commentaire";

function ListeCommentaires({ commentaires, setCommentaires }) {
  function supprimerCommentaire(id) {
    setCommentaires((commentairesActuelles) =>
      commentairesActuelles.filter((commentaire) => commentaire.id != id),
    );
  }

  // Bouton de tri par tri et par nom.

  return (
    <div className="ListeCommentaires">
      <h2>Commentaires</h2>

      {commentaires.map((commentaire) => (
        <Commentaire
          key={commentaire.id}
          {...commentaire}
          supprimerCommentaire={supprimerCommentaire}
        />
      ))}
    </div>
  );
}

export default ListeCommentaires;
