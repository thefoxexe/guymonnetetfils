// Chargeur d'images de next/image pour l'export statique : pour les photos
// de public/photos/, sert la version allégée (640 ou 1080 px de large,
// créée par scripts/photos-variants.py) quand la place à l'écran le permet,
// sinon la photo d'origine. Une photo sans version allégée, et les autres
// images (logos), sont servies telles quelles.
import ready from "../data/photos-variants.json";

const variants = [640, 1080];
const available = new Set(ready);

export default function imageLoader({ src, width }) {
  if (!src.startsWith("/photos/") || !available.has(src.slice("/photos/".length))) return src;
  const variant = variants.find((w) => width <= w);
  return variant ? src.replace("/photos/", `/photos/_${variant}/`) : src;
}
