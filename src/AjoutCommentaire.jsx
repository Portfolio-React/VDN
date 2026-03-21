import "./AjoutCommentaire.css";

function AjoutCommentaire(props) {
  return (
    <div className="AjoutCommentaire">
      <form>
        <div className="form-nom">
          <label>Nom</label>
          <input type="text" name="nom" placeholder="Entrez votre nom" />
        </div>
        <div className="form-commentaire">
          <label>Commentaire</label>
          <textarea
            name="commentaire"
            placeholder="Écrivez votre commentaire ici"
          ></textarea>
        </div>
        <button type="submit">Soumettre</button>
      </form>
    </div>
  );
}

export default AjoutCommentaire;
