import "./Entete.css";

function Entete(props) {
  return (
    <header className="Entete">
      <div className="titres-site">
        <h1>La voie du Nexus</h1>
        <p className="sous-titre">VDN Gaming</p>
      </div>

      <button className="burger" id="burger">
        <i className="fa-solid fa-bars"></i>
      </button>

      <nav className="navBar">
        <ul className="nav-liens" id="liens">
          <li>
            <a href="#1">1</a>
          </li>
          <li>
            <a href="#2">2</a>
          </li>
          <li>
            <a href="#3">3</a>
          </li>
          <li>
            <a href="#4">4</a>
          </li>
          <li>
            <a href="#5">5</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Entete;
