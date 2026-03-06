import { useState } from "react";
import "./NavBar.css";

function NavBar() {
  const [menuOuvert, setMenuOuvert] = useState(false);

  const basculerMenu = () => {
    setMenuOuvert(!menuOuvert);
  };

  return (
    <div className="NavBar">
      <button className="burger" onClick={basculerMenu}>
        <i className="fa-solid fa-bars"></i>
      </button>

      <nav className="navBar">
        <ul className={`nav-liens ${menuOuvert ? "active" : ""}`}>
          <li>
            <a href="#1">Le jeu</a>
          </li>
          <li>
            <a href="#2">Synopsis</a>
          </li>
          <li>
            <a href="#3">Annonces</a>
          </li>
          <li>
            <a href="#4">Gallerie</a>
          </li>
          <li>
            <a href="#5">L'équipe de développement</a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default NavBar;
