import "./Plebiscite.css";
import { useEffect, useState } from "react";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ToggleButton from "@mui/material/ToggleButton";

function Plebiscite() {
  const [support, setSupport] = useState(() =>
    JSON.parse(localStorage.getItem("support") ?? "false"),
  );

  const [compteurSupporteur, setCompteurSupporteur] = useState(() =>
    JSON.parse(localStorage.getItem("compteurSupporteur") ?? "128"),
  );

  useEffect(() => {
    localStorage.setItem("support", JSON.stringify(support));
    localStorage.setItem(
      "compteurSupporteur",
      JSON.stringify(compteurSupporteur),
    );
  }, [support, compteurSupporteur]);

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
