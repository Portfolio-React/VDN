import "./Equipe.css";
import Createur from "./Createur";
import createurs from "../data/createurs.json";

function Equipe(props) {
  return (
    <div className="Equipe">
      {createurs.map((createur) => (
        <Createur
          key={createur.id}
          id={createur.id}
          nom={createur.nom}
          pronom={createur.pronom}
          role1={createur.role1}
          role2={createur.role2}
          interet={createur.interet}
          site={createur.site}
          {...props}
        />
      ))}
    </div>
  );
}

export default Equipe;
