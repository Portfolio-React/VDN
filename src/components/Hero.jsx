import "./Hero.css";
import Bouton from "./Bouton";

function Hero() {
  return (
    <div className="Hero">
      <video className="video-bg" autoPlay loop muted playsInline>
        <source src="/h26-tp1-skyler/videos/nexus.mp4" type="video/mp4" />
      </video>

      <div className="etiquettes">
        <span className="etiquette">Coop</span>
        <span className="etiquette">Roguelite</span>
        <span className="etiquette">Linéaire</span>
        <span className="etiquette">Puzzle</span>
        <span className="etiquette">Split screen</span>
      </div>

      <div className="hero-text">
        <h2>Télécharger la démo</h2>
        <Bouton texte="JOUER" />
      </div>
    </div>
  );
}

export default Hero;
