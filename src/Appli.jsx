import "./Appli.css";
import { useEffect, useState } from "react";
import Entete from "./Entete";
import Principal from "./Principal";
import Pied2Page from "./Pied2Page";
import BoutonDefilerHaut from "./BoutonDefilerHaut";

function Appli() {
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
