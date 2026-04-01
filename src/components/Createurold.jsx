import "./Createur.css";
import Createur from "./Createur";
import createurs from "../data/createurs.json";

function Createur({ id, nom, role1, role2 }) {
  return (
    <article className="Createur">
      <span className="nom">{nom}</span>
      <span className="image">
        <img src={`./images/createurs/${id}.jpg`} alt={nom} />
      </span>
      <div className="info-createur">
        <span className="role1">{role1}</span>
        <span className="role2">{role2}</span>
      </div>
    </article>
  );
}

export default Createur;
