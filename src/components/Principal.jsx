import "./Principal.css";
import Hero from "./Hero";
import Synopsis from "./Synopsis";
import Gallerie from "./Gallerie";
import Equipe from "./Equipe";
import Commentaires from "./Commentaires";

function Principal(props) {
  // Fonction ici
  return (
    <main className="Principal">
      <section id="hero" className="hero">
        <Hero />
      </section>
      <section id="synopsis" className="synopsis">
        <h2>Synopsis</h2>
        <Synopsis />
      </section>
      <section id="gallerie" className="gallerie">
        <h2>Gallerie</h2>
        <Gallerie />
      </section>
      <section id="equipe" className="equipe">
        <h2>L'équipe de développement</h2>
        <Equipe />
      </section>
      <section id="commentaire" className="commentaire">
        <h2>Vos retours</h2>
        <Commentaires />
      </section>
      <section id="plebiscite" className="plebiscite">
        <h2>Encouragez le développement du projet</h2>
        <p>Cliquez pour montrer votre intérêt pour le jeu.</p>
      </section>
    </main>
  );
}

export default Principal;
