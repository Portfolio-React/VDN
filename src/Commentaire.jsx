import "./Commentaire.css";

function Commentaire(nom, date, texte) {
  return (
    <div className="Commentaire">
      <span className="nom">{nom}</span>
      <span className="date">{date}</span>
      <span className="texte">{texte}</span>
    </div>
  );
}

export default Commentaire;
