/**
 * Composant NavBar
 * Barre de navigation responsive avec bouton burger.
 */

import { useState } from "react";
import "./NavBar.css";

function NavBar() {
  const [menuOuvert, setMenuOuvert] = useState(false);

  const basculerMenu = () => {
    setMenuOuvert(!menuOuvert);
  };

  return (
    <div className="NavBar">
      {/* Bouton burger pour mobile */}
      <button className="burger" onClick={basculerMenu}>
        <i className="fa-solid fa-bars"></i>
      </button>

      {/* Navigation principale */}
      <nav className="navBar">
        <ul className={`nav-liens ${menuOuvert ? "active" : ""}`}>
          <li>
            <a href="#hero">Le jeu</a>
          </li>
          <li>
            <a href="#synopsis">Synopsis</a>
          </li>
          <li>
            <a href="#gallerie">Gallerie</a>
          </li>
          <li>
            <a href="#equipe">L'équipe de développement</a>
          </li>
          <li>
            <a href="#commentaire">Vos retours</a>
          </li>
          <li>
            <a href="#plebiscite">Encouragez</a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default NavBar;
