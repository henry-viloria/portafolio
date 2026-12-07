import { readFile } from "node:fs/promises";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { Lora } from "next/font/google";
import { buildPrintCv, type PrintCv, type Variant } from "@/lib/cv-print";

/**
 * Plantilla del CV en PDF (formato de una columna, Lora, carta).
 * Solo existe en desarrollo: scripts/generar-cv.mjs la imprime a PDF en public/descargas/.
 * ?portafolio=<url> agrega el enlace al portafolio. ?archivo=<ruta.json> imprime otros datos con el mismo formato (p. ej. versiones propias del CV).
 */
const lora = Lora({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"] });

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

const css = `
@page { size: letter; margin: 32pt 50pt 26pt; }
html, body { background: #fff !important; }
body > header, body > footer, body > script { display: none !important; }
main { min-height: 0 !important; }
.cvp { color: #222; font-size: 10pt; line-height: 1.27; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
@media screen { .cvp { width: 8.5in; box-sizing: border-box; padding: 32pt 50pt; margin: 0 auto; background: #fff; } }
.cvp * { margin: 0; padding: 0; }
.cvp h1 { text-align: center; font-weight: 700; font-size: 24pt; line-height: 1.05; color: #111; letter-spacing: -0.01em; }
.cvp .contact { margin-top: 0; text-align: center; font-size: 8.4pt; line-height: 1.45; color: #555; }
.cvp .contact a { color: #555; text-decoration: none; }
.cvp .contact a.u { color: #1155cc; text-decoration: underline; }
.cvp .avail { text-align: center; font-size: 8.4pt; color: #555; }
.cvp .first { margin-top: 3pt; }
.cvp .summary { margin-top: 7pt; padding-top: 7pt; border-top: 0.75pt solid #999; font-style: italic; color: #444; }
.cvp h2 { break-after: avoid; margin-top: 10pt; padding-bottom: 2pt; border-bottom: 0.9pt solid #222; font-size: 10.2pt; font-weight: 700; color: #111; text-transform: uppercase; }
.cvp .sec { margin-top: 5pt; }
.cvp b { font-weight: 700; color: #111; }
.cvp .row { display: flex; justify-content: space-between; gap: 12pt; }
.cvp .job { margin-top: 7pt; break-inside: avoid; }
.cvp .job:first-child { margin-top: 5pt; }
.cvp .r { text-align: right; white-space: nowrap; }
.cvp i { font-style: italic; }
.cvp ul { list-style: none; }
.cvp li { position: relative; padding-left: 16pt; }
.cvp li::before { content: "•"; position: absolute; left: 3pt; }
`;

const amplio = `
@page { size: letter; margin: 46pt 56pt 30pt; }
.cvp { font-size: 10.3pt; line-height: 1.4; }
@media screen { .cvp { padding: 46pt 56pt; } }
.cvp h1 { font-size: 25pt; }
.cvp .first { margin-top: 3pt; }
.cvp .summary { margin-top: 8pt; padding-top: 8pt; }
.cvp h2 { margin-top: 15pt; }
.cvp .sec { margin-top: 6pt; }
.cvp .job { margin-top: 10pt; }
.cvp .job:first-child { margin-top: 6pt; }
`;

function Contact({ items, first }: { items: PrintCv["contact"][number]; first?: boolean }) {
  return (
    <p className={first ? "contact first" : "contact"}>
      {items.map((c, i) => (
        <Fragment key={c.text}>
          {i > 0 && " · "}
          {c.href ? (
            <a href={c.href} className={c.href.startsWith("http") ? "u" : undefined}>
              {c.text}
            </a>
          ) : (
            c.text
          )}
        </Fragment>
      ))}
    </p>
  );
}

export default async function CvPrintPage({
  params,
  searchParams,
}: {
  params: Promise<{ variante: string }>;
  searchParams: Promise<{ archivo?: string; portafolio?: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  const { variante } = await params;
  const { archivo, portafolio } = await searchParams;

  let data: PrintCv;
  if (archivo) data = JSON.parse(await readFile(archivo, "utf8"));
  else if (variante === "tecnico" || variante === "rrhh") data = buildPrintCv(variante as Variant, portafolio);
  else notFound();

  return (
    <div className={`cvp ${lora.className}`}>
      <style>{data.layout === "amplio" ? css + amplio : css}</style>
      <h1>{data.name}</h1>
      {data.contact.map((line, i) => (
        <Contact key={i} items={line} first={i === 0} />
      ))}
      {data.availability && <p className="avail">{data.availability}</p>}
      <p className="summary">{data.summary}</p>

      <h2>{data.skillsTitle ?? "Habilidades técnicas"}</h2>
      <div className="sec">
        {data.skills.map((s) => (
          <p key={s.label}>
            <b>{s.label}:</b> {s.items}
          </p>
        ))}
      </div>

      <h2>Experiencia profesional</h2>
      <div>
        {data.experience.map((e) => (
          <div key={e.company + e.role} className="job">
            <div className="row">
              <b>{e.company}</b>
              <b className="r">{e.location}</b>
            </div>
            <div className="row">
              <span>{e.role}</span>
              <i className="r">{e.period}</i>
            </div>
            <ul>
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {e.tech && (
              <p>
                <b>Tecnologías:</b> {e.tech}
              </p>
            )}
          </div>
        ))}
      </div>

      <h2>Educación</h2>
      {data.education.map((ed) => (
        <div key={ed.place} className="job">
          <div className="row">
            <b>{ed.place}</b>
            <b className="r">{ed.location}</b>
          </div>
          <div className="row">
            <span>{ed.title}</span>
            <i className="r">{ed.date}</i>
          </div>
        </div>
      ))}

    </div>
  );
}
