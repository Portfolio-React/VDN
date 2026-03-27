import { useState } from "react";
import "./Appli.css";
import Principal from "./components/Principal";
import Entete from "./components/Entete";
import Pied2Page from "./components/Pied2Page";
import BoutonDefilerHaut from "./components/BoutonDefilerHaut";

function Appli() {
  // Fonction ici
  return (
    <div className="Appli">
      <Entete />
      <Principal />
      <Pied2Page />
      <BoutonDefilerHaut />
    </div>
  );
}

export default Appli;
