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
          role1={createur.role1}
          role2={createur.role2}
          {...props}
        />
      ))}
    </div>
  );
}

export default Equipe;
