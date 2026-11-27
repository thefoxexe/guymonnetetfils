import manifest from "@/data/photos-manifest.json";
import sizes from "@/data/photos-sizes.json";
import { photoAlts } from "@/data/photo-alts";

/**
 * Emplacements photo du site. Chaque emplacement a un nom fixe ; une photo
 * déposée dans `public/photos/` sous ce nom, à la racine ou dans un
 * sous-dossier (extension libre : .jpg, .png, .webp, .avif), s'affiche
 * automatiquement au build suivant. Sans photo,
 * l'emplacement affiche « Photo à définir » avec le nom de fichier attendu.
 * Liste complète des emplacements : PHOTOS.md.
 */
const files = manifest as string[];

function photoFile(slot: string): string | undefined {
  // Le fichier peut être rangé dans un sous-dossier : seul son nom compte.
  return files.find((path) => path.replace(/^.*\//, "").replace(/\.[^.]+$/, "") === slot);
}

export function photoSrc(slot: string): string | undefined {
  const file = photoFile(slot);
  return file ? `/photos/${file}` : undefined;
}

/** Largeur et hauteur de la photo, en pixels. */
export function photoSize(slot: string): { width: number; height: number } | undefined {
  const file = photoFile(slot);
  const size = file ? (sizes as Record<string, number[] | null>)[file] : undefined;
  return size && size.length === 2 ? { width: size[0]!, height: size[1]! } : undefined;
}

/**
 * Texte alternatif d'une photo : sa description (src/data/photo-alts.ts)
 * suivie du contexte de la page, ou `fallback` si elle n'est pas décrite.
 */
export function photoAlt(slot: string, context: string | undefined, fallback: string): string {
  const description = photoAlts[slot];
  if (!description) return fallback;
  return context ? `${description}, ${context}` : description;
}

/** Nombre maximal de photos de galerie par réalisation. */
export const MAX_GALLERY_PHOTOS = 12;
/** Nombre maximal de photos d'illustration par domaine (carrousel). */
export const MAX_SERVICE_PHOTOS = 20;

export const slots = {
  homeCover: "accueil-couverture",
  companyCover: "entreprise-couverture",
  companyDepot2020: "entreprise-inauguration-depot-2020",
  companyDepot: "entreprise-depot-riddes",
  teamCover: "equipe-couverture",
  teamDirector: "equipe-frederic-monnet",
  serviceCover: (slug: string) => `domaine-${slug}-couverture`,
  serviceIllustration: (slug: string, n: number) => `domaine-${slug}-${n}`,
  projectCover: (slug: string) => `chantier-${slug}-couverture`,
  projectGallery: (slug: string, n: number) => `chantier-${slug}-${n}`,
};

/**
 * Photo verticale (plus haute que large) : affichée en grand dans les
 * galeries, sur deux rangées de haut, sans être recadrée en paysage.
 */
export function isTallPhoto(slot: string): boolean {
  const size = photoSize(slot);
  return Boolean(size && size.height > size.width * 1.15);
}

/** Photos de galerie présentes pour une réalisation (chantier-<slug>-1, -2…). */
export function projectGallery(slug: string): { slot: string; src: string }[] {
  const found: { slot: string; src: string }[] = [];
  for (let n = 1; n <= MAX_GALLERY_PHOTOS; n++) {
    const slot = slots.projectGallery(slug, n);
    const src = photoSrc(slot);
    if (src) found.push({ slot, src });
  }
  return found;
}

/**
 * Emplacements du carrousel d'un domaine : les photos présentes
 * (domaine-<slug>-1, -2…), complétées par des emplacements vides pour en
 * afficher au moins trois.
 */
export function serviceIllustrations(slug: string): string[] {
  const all = Array.from({ length: MAX_SERVICE_PHOTOS }, (_, i) => slots.serviceIllustration(slug, i + 1));
  const present = all.filter((slot) => photoSrc(slot));
  const missing = all.filter((slot) => !photoSrc(slot));
  return [...present, ...missing.slice(0, Math.max(0, 3 - present.length))];
}
