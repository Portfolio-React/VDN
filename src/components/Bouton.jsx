/*
 * Composant Bouton personnalisé avec animation (motion)
 * - Affiche un bouton stylisé
 * - Gère les interactions (hover / click)
 */

import "./Bouton.css";
import { motion } from "framer-motion";

function Bouton({ texte, onClick }) {
  // Style de base du bouton.
  const box = {
    width: 135,
    height: 45,
    borderRadius: 100,
  };

  return (
    <div className="Bouton">
      <motion.div
        className="btn"
        // Animation au survol.
        whileHover={{ scale: 1.1 }}
        // Animation au clic.
        whileTap={{ scale: 0.9 }}
        // Application du style inline.
        style={box}
        // Gestion du clic.
        onClick={onClick}
      >
        {texte}
      </motion.div>
    </div>
  );
}

export default Bouton;
