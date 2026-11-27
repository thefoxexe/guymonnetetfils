import { company } from "@/data/company";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { photoSrc, projectGallery, serviceIllustrations, slots } from "@/lib/photos";

// Plan du site avec les photos de chaque page (extension image de Google),
// pour que les photos des chantiers soient trouvées par Google Images.
// Écrit à la main : le sitemap intégré de Next.js 14 ne gère pas les images.
export const dynamic = "force-static";

type Entry = { path: string; priority: number; changefreq: string; images: string[] };

function present(list: (string | undefined)[]): string[] {
  return list.filter((src): src is string => Boolean(src));
}

function escape(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function GET() {
  const home = photoSrc(slots.homeCover);
  const entries: Entry[] = [
    { path: "/", priority: 1, changefreq: "weekly", images: present([home]) },
    { path: "/entreprise/", priority: 0.6, changefreq: "monthly", images: present([photoSrc(slots.companyCover)]) },
    {
      path: "/services/",
      priority: 0.8,
      changefreq: "monthly",
      images: present(services.map((s) => photoSrc(slots.serviceCover(s.slug)))),
    },
    {
      path: "/realisations/",
      priority: 0.8,
      changefreq: "weekly",
      images: present(projects.map((p) => photoSrc(slots.projectCover(p.slug)))),
    },
    { path: "/equipe/", priority: 0.6, changefreq: "monthly", images: present([photoSrc(slots.teamCover)]) },
    { path: "/contact/", priority: 0.6, changefreq: "yearly", images: [] },
    ...services.map((s) => ({
      path: `/services/${s.slug}/`,
      priority: 0.8,
      changefreq: "monthly",
      images: present([photoSrc(slots.serviceCover(s.slug)), ...serviceIllustrations(s.slug).map(photoSrc)]),
    })),
    ...projects.map((p) => ({
      path: `/realisations/${p.slug}/`,
      priority: 0.8,
      changefreq: "monthly",
      images: present([photoSrc(slots.projectCover(p.slug)), ...projectGallery(p.slug).map((g) => g.src)]),
    })),
    { path: "/mentions-legales/", priority: 0.2, changefreq: "yearly", images: [] },
    { path: "/confidentialite/", priority: 0.2, changefreq: "yearly", images: [] },
  ];

  const lastmod = new Date().toISOString().slice(0, 10);
  const url = (path: string) => escape(new URL(path, company.siteUrl).toString());
  const body = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${url(e.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n` +
        e.images.map((src) => `    <image:image><image:loc>${url(src)}</image:loc></image:image>\n`).join("") +
        `  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
