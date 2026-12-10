/** "Mon Projet" → "mon-projet", pour nommer les fichiers exportés. */
export function slugify(name: string) {
  return name.replace(/\s+/g, "-").toLowerCase();
}

/** Déclenche le téléchargement de `data` sérialisé en JSON indenté. */
export function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
