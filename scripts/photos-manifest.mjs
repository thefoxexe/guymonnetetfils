// Liste les photos déposées dans public/photos/ (sous-dossiers compris, par
// exemple un dossier par chantier) et écrit
// src/data/photos-manifest.json. Lancé automatiquement avant `next dev` et
// `next build` (scripts predev/prebuild) : une photo nommée d'après son
// emplacement (ex. « domaine-transport-couverture.jpg ») remplace alors
// l'emplacement « Photo à définir » correspondant, sans toucher au code.
import { readdirSync, writeFileSync, existsSync, statSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public", "photos");
const extensions = /\.(webp|jpe?g|png|avif)$/i;

// Chemins relatifs à public/photos/, avec « / » comme séparateur.
function list(folder, prefix = "") {
  return readdirSync(folder).flatMap((name) => {
    const full = join(folder, name);
    // _640/ et _1080/ : versions allégées (scripts/photos-variants.py), pas des emplacements.
    if (statSync(full).isDirectory()) return name.startsWith("_") ? [] : list(full, `${prefix}${name}/`);
    return extensions.test(name) ? [`${prefix}${name}`] : [];
  });
}

const files = existsSync(dir) ? list(dir).sort() : [];

// Dimensions de chaque photo (largeur, hauteur), lues dans l'en-tête du
// fichier : elles servent à repérer les photos verticales et à renseigner
// les balises de partage (og:image).
function size(file) {
  const b = readFileSync(file);
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (chunk === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
    }
  }
  if (b[0] === 0x89 && b.toString("ascii", 1, 4) === "PNG") return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i < b.length; ) {
      const marker = b[i + 1];
      const length = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      }
      i += 2 + length;
    }
  }
  return null;
}

const sizes = Object.fromEntries(files.map((file) => [file, size(join(dir, file))]));

writeFileSync(join(root, "src", "data", "photos-manifest.json"), JSON.stringify(files, null, 2) + "\n");
writeFileSync(join(root, "src", "data", "photos-sizes.json"), JSON.stringify(sizes, null, 2) + "\n");

// Images de partage déjà prêtes (public/photos/_og/, scripts/photos-variants.py).
const og = existsSync(join(dir, "_og")) ? list(join(dir, "_og")).sort() : [];
writeFileSync(join(root, "src", "data", "photos-og.json"), JSON.stringify(og, null, 2) + "\n");

// Photos qui ont leurs versions allégées (_640/ et _1080/) : le chargeur
// d'images ne les sert que si elles existent vraiment.
const variants = files.filter((file) => ["_640", "_1080"].every((v) => existsSync(join(dir, v, file))));
writeFileSync(join(root, "src", "data", "photos-variants.json"), JSON.stringify(variants) + "\n");
console.log(`photos-manifest : ${files.length} photo(s) trouvée(s) dans public/photos/`);
