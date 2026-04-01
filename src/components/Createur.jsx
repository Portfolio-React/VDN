import "./Createur.css";
import { motion } from "motion/react";

function Createur({ id, nom, role1, role2 }) {
  return (
    <motion.article className="Createur" whileHover={{ scale: 1.1 }}>
      <span className="nom">{nom}</span>
      <span className="image">
        <img src={`./images/createurs/${id}.jpg`} alt={nom} loading="lazy" />
      </span>
      <div className="info-createur">
        <span className="role1">{role1}</span>
        <span className="role2">{role2}</span>
      </div>
    </motion.article>
  );
}

export default Createur;
