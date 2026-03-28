import "./Hero.css";

function Hero(props) {
  return (
    <div className="Hero">
      <div className="etiquettes">
        <span className="etiquette">Coop</span>
        <span className="etiquette">Roguelite</span>
        <span className="etiquette">Linéaire</span>
        <span className="etiquette">Puzzle</span>
        <span className="etiquette">Split screen</span>
      </div>
      <div className="hero-text">
        <h2>Télécharger la démo</h2>
        <button>TÉLÉCHARGER</button>
      </div>
    </div>
  );
}

export default Hero;
