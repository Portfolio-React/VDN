import "./Entete.css";
import NavBar from "./NavBar";

function Entete(props) {
  return (
    <header className="Entete">
      <div className="titres-site">
        <h1>La voie du Nexus</h1>
        <p className="sous-titre">VDN Gaming</p>
      </div>
      <NavBar />
    </header>
  );
}

export default Entete;
