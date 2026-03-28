// Trier les commentaires par ordre alphabétique du pseudo
export function trierCommentairesAlphabetique(commentaires) {
  return [...commentaires].sort((a, b) =>
    a.pseudo.localeCompare(b.pseudo, "fr", { sensitivity: "base" }),
  );
}

export function trierCommentairesParDate(commentaires) {
  return [...commentaires].sort((a, b) => new Date(b.date) - new Date(a.date));
}
