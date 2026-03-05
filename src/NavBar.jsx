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
    </div>
  );
}

export default NavBar;
