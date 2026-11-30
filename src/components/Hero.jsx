/**
 * Composant Hero
 * Section principale avec vidéo de fond, tags et bouton jouer (non fonctionnel).
 */

import "./Hero.css";
import Bouton from "./Bouton";

function Hero() {
  // Liste des étiquettes (tags du projet)
  const etiquettes = [
    "Coop",
    "Roguelite",
    "Linéaire",
    "Puzzle",
    "Split screen",
  ];

  return (
    <div className='Hero'>
      {/* Vidéo de fond */}
      <video
        className='video-bg'
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src={`${import.meta.env.BASE_URL}videos/nexus.mp4`}
          type='video/mp4'
        />
      </video>

      {/* Liste des étiquettes */}
      <div className='etiquettes'>
        {etiquettes.map((etiquette, index) => (
          <span
            className='etiquette'
            key={index}
          >
            {etiquette}
          </span>
        ))}
      </div>

      <div className='hero-text'>
        <h2>Télécharger la démo</h2>

        <Bouton
          texte='TÉLÉCHARGER'
          href='https://itsspo0ks.itch.io/la-voie-du-nexus'
        />
      </div>
    </div>
  );
}

export default Hero;
