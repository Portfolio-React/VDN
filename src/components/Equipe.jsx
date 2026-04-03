/*
 * Composant Equipe
 * Affiche la liste des créateurs à partir d'un fichier JSON.
 */

import "./Equipe.css";
import Createur from "./Createur";
import createurs from "../data/createurs.json";

function Equipe(props) {
  return (
    <div className="Equipe">
      {createurs.map(({ id, nom, role1, role2 }) => (
        <Createur key={id} id={id} nom={nom} role1={role1} role2={role2} />
      ))}
    </div>
  );
}

export default Equipe;
