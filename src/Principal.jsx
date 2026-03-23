import "./Principal.css";
import { createTheme } from "@mui/material/styles";
import Synopsis from "./Synopsis";
import Hero from "./Hero";
import Gallerie from "./Gallerie";
import Equipe from "./Equipe";
import Commentaires from "./Commentaires";

const theme = createTheme({
  palette: {
    clr1: "#050f0c",
    clr2: "#0c231b",
    clr3: "#143d2e",
    clr4: "#2d5f47",
    clr5: "#66aa7a",
    clr6: "#c9e7cf",
    clr7: "#041919",
    clr8: "#092b2a",
    clr9: "#0a403e",
    clr10: "#166b64",
    clr11: "#269481",
    clr12: "#6cd9c5",
  },
});

function Principal(props) {
  return (
    <main className="Principal">
      <section id="1">
        <h2>La voie du Nexus</h2>
        <Hero />
        {/* Ici il y aura la bannière avec Le titre, le type de jeu, les étiquettes descriptives, un lien non actif vers le jeu */}
        {/* Une autre partie pourrais développer un peu les 5 mots */}
        <p></p>
      </section>
      <section id="2">
        <h2>Synopsis</h2>
        <Synopsis />
      </section>

      <section id="3">
        <h2>Annonces</h2>
        <p>Restez à l'affût des dernières mises à jour et annonces du jeu.</p>
        <article>{/* ici il y aura le dev blog */}</article>
      </section>

      <section id="4">
        <h2>Gallerie</h2>
        <Gallerie />
      </section>

      <section id="5">
        <h2>L'équipe de développement</h2>
        <Equipe />
      </section>
      <section id="6">
        <Commentaires />
      </section>
      {/* faire commentaire, ajouter commentaire et Plébiscite de la communauté */}
    </main>
  );
}

export default Principal;
