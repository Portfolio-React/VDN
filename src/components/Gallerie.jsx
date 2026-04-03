/*
 * Composant Gallerie
 * Affiche une grille d'éléments (images à venir)
 *    comme nous n'avons pas encore de médias.
 */

import "./Gallerie.css";

function Gallerie() {
  // Nombre d'éléments à afficher dans la galerie.
  const items = Array.from({ length: 9 });

  return (
    <div className="Gallerie">
      {items.map((_, index) => (
        <div className="item" key={index}>
          <div className="temporaire">Image à venir</div>
        </div>
      ))}
    </div>
  );
}

export default Gallerie;
