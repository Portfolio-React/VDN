/*
 * Composant Bouton personnalisé avec animation (motion)
 * - Affiche un bouton stylisé
 * - Gère les interactions (hover / click)
 */

import "./Bouton.css";
import { motion } from "framer-motion";

function Bouton({ texte, onClick, href }) {
  // Style de base du bouton.
  const box = { width: 135, height: 45, borderRadius: 100 };
  const Element = href ? motion.a : motion.div;

  return (
    <div className='Bouton'>
      <Element
        className='btn'
        // Animation au survol.
        whileHover={{ scale: 1.1 }}
        // Animation au clic.
        whileTap={{ scale: 0.9 }}
        // Application du style inline.
        style={box}
        // Gestion du clic.
        onClick={onClick}
        href={href}
      >
        {texte}
      </Element>
    </div>
  );
}

export default Bouton;
