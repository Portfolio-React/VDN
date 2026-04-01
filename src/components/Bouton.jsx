import "./Bouton.css";
import { motion } from "motion/react";

function Bouton({ texte, onClick }) {
  const box = {
    width: 135,
    height: 50,
    borderRadius: 100,
  };

  return (
    <div className="Bouton">
      <motion.div
        className="btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={box}
        onClick={onClick}
      >
        {texte}
      </motion.div>
    </div>
  );
}

export default Bouton;
