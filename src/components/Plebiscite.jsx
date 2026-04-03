/**
 * Composant Plebiscite
 * Bouton “support” avec compteur, persistant dans localStorage.
 */

import "./Plebiscite.css";
import { useEffect, useState } from "react";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ToggleButton from "@mui/material/ToggleButton";

function Plebiscite() {
  // Récupère l'état de support depuis localStorage ou false par défaut.
  const [support, setSupport] = useState(() =>
    JSON.parse(localStorage.getItem("support") ?? "false"),
  );

  // Compteur de supporteurs depuis localStorage ou 128 par défaut pour simulation.
  const [compteurSupporteur, setCompteurSupporteur] = useState(() =>
    JSON.parse(localStorage.getItem("compteurSupporteur") ?? "128"),
  );

  // Sauvegarde automatique dans localStorage à chaque changement.
  useEffect(() => {
    localStorage.setItem("support", JSON.stringify(support));
    localStorage.setItem(
      "compteurSupporteur",
      JSON.stringify(compteurSupporteur),
    );
  }, [support, compteurSupporteur]);

  /**
   * Gestion du toggle :
   * - si déjà support → décrémente compteur
   * - sinon → incrémente compteur
   * - inverse l'état support
   */
  const gestionToggle = () => {
    if (support) {
      setCompteurSupporteur((precedent) => precedent - 1);
    } else {
      setCompteurSupporteur((precedent) => precedent + 1);
    }

    setSupport((precedent) => !precedent);
  };

  return (
    <div className="Plebiscite">
      <ToggleButton value="support" selected={support} onChange={gestionToggle}>
        <ThumbUpIcon />
        Supporteurs {compteurSupporteur}
      </ToggleButton>
    </div>
  );
}

export default Plebiscite;
