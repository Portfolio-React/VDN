/*
 * Composant BoutonDefilerHaut
 * Permet de remonter en haut de la page avec un scroll fluide.
 */

import "./BoutonDefilerHaut.css";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import IconButton from "@mui/material/IconButton";

function BoutonDefilerHaut(props) {
  /*
   * Fait défiler la page vers le haut.
   * - Utilise un comportement fluide (smooth).
   */
  const defilerHaut = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="BoutonDefilerHaut">
      <IconButton
        className="boutonDefilerHaut"
        onClick={defilerHaut}
        size="large"
        color="inherit"
        aria-label="Remonter en haut de la page"
      >
        <ArrowUpwardRoundedIcon fontSize="large" />
      </IconButton>
    </div>
  );
}

export default BoutonDefilerHaut;
