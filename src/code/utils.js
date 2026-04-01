// Trier les commentaires par ordre alphabétique du pseudo
export function trierCommentairesAlphabetique(commentaires) {
  return [...commentaires].sort((a, b) =>
    a.pseudo.localeCompare(b.pseudo, "fr", { sensitivity: "base" }),
  );
}

// Trier les commentaires par date
// ordre = "desc" (plus récents en premier) ou "asc" (plus anciens en premier)
export function trierCommentairesParDate(commentaires, ordre = "desc") {
  const resultat = [...commentaires].sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  );

  return ordre === "desc" ? resultat.reverse() : resultat;
}
