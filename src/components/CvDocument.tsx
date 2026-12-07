"use client";

import Image from "next/image";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { ArrowLeftRight, Check, Copy, Download } from "lucide-react";
import { cv, profile, site } from "@/content";
import CompanyLogo from "@/components/CompanyLogo";
import Icon from "@/components/Icon";
import Rich from "@/components/Rich";

type Mode = "tech" | "hr";

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** Contenido según la versión: técnica (por defecto) o para RRHH, sin tecnicismos. */
function view(mode: Mode) {
  const hr = mode === "hr";
  return {
    summary: hr ? cv.hr.summary : cv.summary,
    metrics: hr ? cv.hr.metrics : cv.metrics,
    skills: hr ? cv.hr.skills : cv.skills,
    experience: cv.experience.map((e) => ({ ...e, bullets: hr ? e.hrBullets : e.bullets, tags: hr ? [] : e.tags })),
  };
}

/** Texto plano del CV, para pegarlo en formularios de empleo. */
function cvAsText(mode: Mode) {
  const v = view(mode);
  return [
    site.fullName,
    cv.headline,
    [site.email, site.phone, ...site.socials.map((s) => s.url.replace(/^https?:\/\/(www\.)?/, ""))]
      .filter(Boolean)
      .join(" · "),
    [site.location, ...site.availability].join(" · "),
    "",
    "PERFIL",
    plain(v.summary),
    "",
    ...v.metrics.map((m) => `- ${m.value}: ${m.label}`),
    "",
    "HABILIDADES",
    ...v.skills.map((s) => `${s.label}: ${s.items}`),
    "",
    "EXPERIENCIA",
    ...v.experience.flatMap((e) => [
      `${e.role} · ${e.company}${e.type ? ` · ${e.type}` : ""} (${e.period})`,
      ...(e.context && mode === "tech" ? [e.context] : []),
      ...e.bullets.map((b) => `- ${plain(b)}`),
      ...(e.tags.length ? [`Tecnologías: ${e.tags.join(", ")}`] : []),
      "",
    ]),
    "PROYECTOS",
    ...cv.highlights.map((h) => `- ${h.name} (${h.meta}): ${plain(h.text)}`),
    "",
    "FORMACIÓN",
    ...cv.education.map((e) => `${e.title} · ${e.place}`),
    "",
    "IDIOMAS",
    cv.languages.map((l) => `${l.name}: ${l.level}`).join(" · "),
  ].join("\n");
}

function Dotted({ items }: { items: ReactNode[] }) {
  return (
    <>
      {items.map((it, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="text-zinc-600">·</span>}
          {it}
        </Fragment>
      ))}
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12 break-inside-avoid">
      <h2 className="mb-5 border-b border-zinc-800 pb-3 text-xl font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}

const btn =
  "inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500";

export default function CvDocument() {
  const [mode, setMode] = useState<Mode>("tech");
  const [copied, setCopied] = useState(false);

  // La versión se guarda en la URL (?vista=rrhh) para poder compartirla.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("vista") === "rrhh") setMode("hr");
  }, []);

  const toggle = () => {
    const next: Mode = mode === "tech" ? "hr" : "tech";
    setMode(next);
    const url = new URL(window.location.href);
    if (next === "hr") url.searchParams.set("vista", "rrhh");
    else url.searchParams.delete("vista");
    window.history.replaceState(null, "", url);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cvAsText(mode));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* el navegador no dejó copiar */
    }
  };

  const v = view(mode);
  const link = "underline decoration-zinc-600 underline-offset-2 transition-colors hover:text-zinc-100";
  const contact: ReactNode[] = [
    <a key="m" href={`mailto:${site.email}`} className={link}>
      {site.email}
    </a>,
    ...(site.phone
      ? [
          <a key="p" href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>
            {site.phone}
          </a>,
        ]
      : []),
    ...site.socials.map((s) => (
      <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
        {s.url.replace(/^https?:\/\/(www\.)?/, "")}
      </a>
    )),
  ];

  return (
    <div id="cv-content">
      {/* Cabecera */}
      <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex min-w-0 items-center gap-5">
          <Image
            src={site.portrait}
            alt={`Retrato de ${site.name}`}
            width={192}
            height={192}
            unoptimized={site.portrait.endsWith(".svg")}
            className="aspect-square h-20 w-20 shrink-0 rounded-full border-2 border-zinc-700 object-cover object-top md:h-24 md:w-24"
          />
          <div className="min-w-0">
            <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl md:leading-tight">{site.fullName}</h1>
            <p className="mt-1.5 text-base font-semibold text-zinc-300">{cv.headline}</p>
          </div>
        </div>

        <div className="no-print flex flex-wrap gap-2 md:shrink-0 md:pt-4">
          {/* PDF generado con scripts/generar-cv.mjs (formato de una columna). */}
          <a
            href={mode === "hr" ? "/descargas/Henry-Viloria-CV-RRHH.pdf" : "/descargas/Henry-Viloria-CV.pdf"}
            download={mode === "hr" ? "CV - Henry Viloria (RRHH).pdf" : "CV - Henry Viloria.pdf"}
            className={`${btn} bg-zinc-100 text-black hover:bg-white`}
          >
            <Download className="h-[18px] w-[18px]" strokeWidth={2} />
            Descargar PDF
          </a>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={mode === "hr"}
            title={mode === "hr" ? "Volver a la versión técnica" : "Versión sin tecnicismos, para Recursos Humanos"}
            className={`${btn} border border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white`}
          >
            <ArrowLeftRight className="h-4 w-4 text-zinc-500" strokeWidth={2} />
            {mode === "hr" ? "CV técnico" : "CV RRHH"}
          </button>
          <button
            type="button"
            onClick={copy}
            className={`${btn} border border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white`}
          >
            {copied ? (
              <Check className="h-[18px] w-[18px] text-emerald-400" strokeWidth={2} />
            ) : (
              <Copy className="h-[18px] w-[18px]" strokeWidth={1.75} />
            )}
            {copied ? "¡Copiado!" : "Copiar CV"}
          </button>
        </div>
      </header>

      {/* Contacto */}
      <div className="mt-7 flex flex-wrap gap-x-3 gap-y-1 text-[0.95rem] text-zinc-400">
        <Dotted items={contact} />
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.95rem] text-zinc-500">
        <Dotted items={[site.location, ...site.availability].map((t) => <span key={t}>{t}</span>)} />
      </div>

      {/* Sobre mí: forma de trabajar (solo en la web; el PDF mantiene el formato clásico) */}
      <section aria-labelledby="sobre-mi" className="no-print mt-10 rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-6 md:p-8">
        <p className="kicker">{profile.kicker}</p>
        <h2 id="sobre-mi" className="mt-3 max-w-3xl text-xl font-extrabold leading-snug tracking-[-0.02em] text-white md:text-2xl">
          {profile.title}
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
          {profile.strengths.map((s) => (
            <div key={s.title}>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
                <Icon name={s.icon} className="h-[18px] w-[18px] text-accent" />
              </span>
              <h3 className="mt-3 text-[0.98rem] font-extrabold tracking-[-0.01em] text-white">{s.title}</h3>
              <p className="mt-1 text-[0.88rem] leading-relaxed text-zinc-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="mt-10 border-zinc-700" />
      {mode === "hr" && (
        <p className="no-print mt-4 text-xs text-zinc-500">
          Estás viendo la versión para Recursos Humanos: el mismo CV, sin tecnicismos.
        </p>
      )}

      {/* Perfil */}
      <Section title="Perfil">
        <p className="leading-relaxed text-zinc-400">
          <Rich text={v.summary} strongClassName="font-normal text-zinc-200" />
        </p>
        <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {v.metrics.map((m) => (
            <div key={m.value} className="rounded-xl border border-zinc-800 bg-zinc-950 px-5 py-4">
              <p className="text-xl font-bold tracking-tight text-white">{m.value}</p>
              <p className="mt-2 text-sm leading-snug text-zinc-500">{m.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Habilidades">
        <dl className="space-y-3 text-sm">
          {v.skills.map((s) => (
            <div key={s.label} className="grid gap-1 sm:grid-cols-[12rem_1fr] sm:gap-4">
              <dt className="font-medium text-zinc-300">{s.label}</dt>
              <dd className="text-zinc-400">{s.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Experiencia">
        <div className="space-y-9">
          {v.experience.map((e) => (
            <div key={`${e.role}-${e.company}`} className="break-inside-avoid border-l-2 border-zinc-800 pl-5">
              <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-4">
                <h3 className="flex flex-wrap items-center gap-x-2 text-base font-medium text-zinc-100">
                  <span>{e.role} ·</span>
                  <CompanyLogo company={e.company} size={16} withName />
                  {e.type && <span className="text-sm font-normal text-zinc-500"> · {e.type}</span>}
                </h3>
                <span className="shrink-0 text-xs text-zinc-500 md:pt-1">{e.period}</span>
              </div>
              {e.context && mode === "tech" && <p className="mt-1 text-sm leading-relaxed text-zinc-500">{e.context}</p>}
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
                {e.bullets.map((b) => (
                  <li key={b}>
                    <Rich text={b} />
                  </li>
                ))}
              </ul>
              {e.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <span key={t} className="badge">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Proyectos">
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
          {cv.highlights.map((h) => (
            <li key={h.name}>
              <strong className="font-semibold text-zinc-100">{h.name}</strong> ({h.meta}): <Rich text={h.text} />
            </li>
          ))}
        </ul>
      </Section>

      <section className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-5 border-b border-zinc-800 pb-3 text-xl font-semibold text-white">Formación</h2>
          {cv.education.map((ed) => (
            <div key={ed.title} className="mb-3">
              <h3 className="text-base font-medium text-zinc-100">{ed.title}</h3>
              <p className="mt-1 text-sm text-zinc-500">{ed.place}</p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="mb-5 border-b border-zinc-800 pb-3 text-xl font-semibold text-white">Idiomas</h2>
          <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-zinc-400">
            <Dotted
              items={cv.languages.map((l) => (
                <span key={l.name}>
                  <strong className="font-semibold text-zinc-100">{l.name}:</strong> {l.level}
                </span>
              ))}
            />
          </p>
        </div>
      </section>
    </div>
  );
}
