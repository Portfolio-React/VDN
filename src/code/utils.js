/**
 * Trie une liste de commentaires par ordre alphabétique selon le pseudo.
 *
 * @param {Array} commentaires - Tableau d'objets commentaires contenant au minimum une propriété "pseudo"
 * @returns {Array} Nouveau tableau trié sans modifier l'original
 */
export function trierCommentairesAlphabetique(commentaires) {
  return [...commentaires].sort((a, b) =>
    // localeCompare permet un tri adapté à la langue française.
    // sensitivity: "base" ignore les accents et la casse (ex: é = e, A = a)
    a.pseudo.localeCompare(b.pseudo, "fr", { sensitivity: "base" }),
  );
}

/**
 * Trie une liste de commentaires selon leur date.
 *
 * @param {Array} commentaires - Tableau d'objets commentaires contenant une propriété "date"
 * @param {string} ordre - "desc" (plus récents en premier) ou "asc" (plus anciens en premier)
 * @returns {Array} Nouveau tableau trié sans modifier l'original
 */
export function trierCommentairesParDate(commentaires, ordre = "desc") {
  const resultat = [...commentaires].sort(
    (a, b) =>
      // Conversion des dates en objets Date pour pouvoir les comparer
      new Date(a.date) - new Date(b.date),
  );

  // Si ordre descendant → on inverse le tableau
  return ordre === "desc" ? resultat.reverse() : resultat;
}
