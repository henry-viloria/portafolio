import { cv, site } from "@/content";

/**
 * Datos del CV en formato PDF (una columna, fuente Lora, tamaño carta).
 * Se arma a partir de `cv` y `site` en content.ts; ver scripts/generar-cv.mjs.
 */
export type PrintCv = {
  /** "amplio": letra y espacios más generosos, para CV con menos contenido. */
  layout?: "compacto" | "amplio";
  name: string;
  /** Líneas de contacto centradas bajo el nombre. */
  contact: { text: string; href?: string }[][];
  availability?: string;
  summary: string;
  skillsTitle?: string;
  skills: { label: string; items: string }[];
  experience: { company: string; location: string; role: string; period: string; bullets: string[]; tech?: string }[];
  education: { place: string; location: string; title: string; date: string }[];
};

export type Variant = "tecnico" | "rrhh";

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** "a, b (c, d), e" → "a · b (c, d) · e": separa por comas que no estén entre paréntesis. */
const dotted = (s: string) => {
  const parts: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of s) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      parts.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  parts.push(cur.trim());
  return parts.filter(Boolean).join(" · ");
};

const months: Record<string, string> = {
  Ene: "Enero", Feb: "Febrero", Mar: "Marzo", Abr: "Abril", May: "Mayo", Jun: "Junio",
  Jul: "Julio", Ago: "Agosto", Sep: "Septiembre", Oct: "Octubre", Nov: "Noviembre", Dic: "Diciembre",
};
const longDate = (s: string) =>
  s.replace(/\b(Ene|Feb|Mar|Abr|May|Jun|Jul|Ago|Sep|Oct|Nov|Dic)\b/g, (m) => months[m]).replace(/\bactualidad\b/, "Actualidad");

const withCountry = (s: string) => (s.includes(",") || s === "Colombia" ? s : `${s}, Colombia`);
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** portfolioUrl: dirección pública del portafolio (si falta, se usa site.url cuando no es local). */
export function buildPrintCv(variant: Variant, portfolioUrl?: string): PrintCv {
  const hr = variant === "rrhh";
  const url = portfolioUrl || site.url;
  const isPublic = !/localhost|127\.0\.0\.1/.test(url);

  const contact: PrintCv["contact"] = [
    [
      { text: site.location.replace(/\s*\(.*\)$/, "") },
      ...(site.phone ? [{ text: site.phone }] : []),
      { text: site.email, href: `mailto:${site.email}` },
    ],
    [
      ...site.socials.map((s) => ({ text: bare(s.url), href: s.url })),
      ...(isPublic ? [{ text: `Portafolio: ${bare(url)}`, href: url }] : []),
    ],
  ];

  return {
    name: site.fullName,
    contact,
    availability: site.availability.join(" · "),
    summary: plain(hr ? cv.hr.summary : cv.summary),
    skillsTitle: hr ? "Habilidades" : "Habilidades técnicas",
    skills: [
      // En RRHH las habilidades son frases: se dejan tal cual.
      ...(hr ? cv.hr.skills : cv.skills.map((s) => ({ label: s.label, items: dotted(s.items) }))),
      { label: "Idiomas", items: cv.languages.map((l) => `${l.name} (${l.level.replace(/ \(([^)]+)\)/, " de $1")})`).join(" · ") },
    ],
    experience: cv.experience.map((e) => {
      const [first, ...rest] = e.type.split(" · ");
      const modality = rest.length ? first : "";
      const location = rest.length ? rest.join(" · ") : first;
      return {
        company: e.company,
        location: withCountry(location),
        role: modality ? `${e.role} – ${modality}` : e.role,
        period: longDate(e.period),
        bullets: (hr ? e.hrBullets : e.bullets).map(plain),
        tech: hr || !e.tags.length ? undefined : e.tags.join(" · "),
      };
    }),
    education: cv.education.map((ed) => {
      const [place, city, date] = ed.place.split(" · ");
      return { place, location: withCountry(city ?? ""), title: ed.title.split(" · ")[0], date: longDate(date ?? "") };
    }),
  };
}
