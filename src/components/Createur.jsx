/**
 * Composant Createur
 * Affiche les informations d’un créateur (nom, image, rôles)
 * avec une animation au survol.
 */

import "./Createur.css";
import { motion } from "framer-motion";

function Createur({ id, nom, role1, role2 }) {
  return (
    <motion.article
      className="Createur"
      // Animation au survol.
      whileHover={{ scale: 1.1 }}
    >
      {/* Nom du créateur */}
      <span className="nom">{nom}</span>

      {/* Image du créateur */}
      <span className="image">
        <img
          src={`./images/createurs/${id}.jpg`}
          alt={`Photo de ${nom}`}
          loading="lazy"
        />
      </span>

      {/* Informations (rôles) */}
      <div className="info-createur">
        <span className="role1">{role1}</span>
        <span className="role2">{role2}</span>
      </div>
    </motion.article>
  );
}

export default Createur;
