import "./ListeCommentaires.css";
import Commentaire from "./Commentaire";
import {
  trierCommentairesAlphabetique,
  trierCommentairesParDate,
} from "../code/utils";

function ListeCommentaires({ commentaires, setCommentaires }) {
  function supprimerCommentaire(id) {
    setCommentaires((commentairesActuelles) =>
      commentairesActuelles.filter((commentaire) => commentaire.id != id),
    );
  }

  function trierParNom() {
    setCommentaires((commentairesActuelles) =>
      trierCommentairesAlphabetique(commentairesActuelles),
    );
  }

  function trierParDate() {
    setCommentaires((commentairesActuelles) =>
      trierCommentairesParDate(commentairesActuelles),
    );
  }

  return (
    <div className="ListeCommentaires">
      <h2>Commentaires</h2>
      <button onClick={trierParNom}>Trier A → Z</button>
      <button onClick={trierParDate}>Plus récents</button>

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
