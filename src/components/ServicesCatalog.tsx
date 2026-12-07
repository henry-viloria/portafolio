"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { services, site, type Audience } from "@/content";
import Icon from "@/components/Icon";

const wa = (text: string) => `https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
const mail = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const chip =
  "shrink-0 rounded-full border px-3 py-1.5 text-[0.8rem] sm:px-3.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500";

/**
 * Catálogo de soluciones.
 * - preview (portada): solo los destacados, con enlace a /servicios.
 * - completo (/servicios): todos, con filtro por público y llamado final.
 * Celular: tarjetas en carrusel horizontal (menos scroll). Escritorio: lista en dos columnas.
 */
export default function ServicesCatalog({ preview = false }: { preview?: boolean }) {
  const [filter, setFilter] = useState<Audience | "todo">("todo");
  const items = preview
    ? services.items.filter((s) => s.featured)
    : services.items.filter((s) => filter === "todo" || s.audiences.includes(filter));
  const Title = preview ? "h2" : "h1";

  return (
    <>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="kicker">{services.kicker}</p>
          <Title className="mt-3.5 max-w-2xl text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
            {services.title}
          </Title>
          {!preview && <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-zinc-400">{services.intro}</p>}
        </div>
        {preview ? (
          <Link href="/servicios" className="group inline-flex items-center gap-2 text-[0.95rem] font-extrabold text-zinc-100">
            Ver todos los servicios
            <span className="text-accent/80 transition-transform group-hover:translate-x-[3px]">→</span>
          </Link>
        ) : (
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Filtrar por tipo de cliente">
          {[{ id: "todo" as const, label: "Todo" }, ...services.audiences].map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={filter === a.id}
              onClick={() => setFilter(a.id)}
              className={`${chip} ${
                filter === a.id
                  ? "border-white bg-white text-black"
                  : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
        )}
      </div>

      <div className="-mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-0 md:overflow-visible md:border-t md:border-zinc-800/80 md:px-0 md:pb-0">
        {items.map((s) => (
          <article
            key={s.need}
            className="group flex w-[82%] shrink-0 snap-start gap-4 rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-4 md:w-auto md:rounded-none md:border-0 md:border-b md:border-zinc-800/80 md:bg-transparent md:px-0 md:py-5"
          >
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
              <Icon name={s.icon} className="h-[18px] w-[18px] text-accent" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <h3 className="text-[1rem] font-extrabold leading-snug tracking-[-0.01em] text-white">{s.need}</h3>
              <p className="mt-1 flex-1 text-[0.86rem] leading-relaxed text-zinc-400">{s.solution}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.8rem]">
                <span className="inline-flex items-center gap-3">
                  <span className="font-semibold text-zinc-200">Cotizar:</span>
                  {site.phone && (
                    <a
                      href={wa(`Hola Henry, vi tu portafolio. Me interesa: ${s.solution}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-accent"
                    >
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                      WhatsApp
                    </a>
                  )}
                  <a
                    href={mail(`Cotización: ${s.need}`, `Hola Henry, vi tu portafolio. Me interesa: ${s.solution}`)}
                    className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-accent"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={2} />
                    Correo
                  </a>
                </span>
                {s.proof && (
                  <Link href={s.proof.href} className="inline-flex items-center gap-1.5 text-zinc-500 transition-colors hover:text-zinc-200">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    Caso real: {s.proof.label}
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {!preview && (
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-accent/30 bg-accent/[0.05] p-5 md:flex-row md:items-center md:justify-between md:px-6 md:py-5">
        <div>
          <p className="text-lg font-extrabold tracking-[-0.01em] text-white">{services.cta.title}</p>
          <p className="mt-1 text-[0.92rem] text-zinc-400">{services.cta.text}</p>
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.78rem] text-zinc-500">
            {services.modes.map((m, i) => (
              <span key={m} className="inline-flex items-center gap-3">
                {i > 0 && <span className="text-zinc-700">·</span>}
                {m}
              </span>
            ))}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {site.phone && (
            <a
              href={wa("Hola Henry, vi tu portafolio y tengo una idea que me gustaría construir.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-zinc-100 px-4 text-sm font-semibold text-black transition-colors hover:bg-white"
            >
              <MessageCircle className="h-[18px] w-[18px]" strokeWidth={2} />
              {services.cta.button}
            </a>
          )}
          <a
            href={mail("Proyecto a la medida", "Hola Henry, vi tu portafolio y tengo una idea que me gustaría construir.")}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-700 px-4 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
          >
            <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} />
            {services.cta.emailButton}
          </a>
        </div>
      </div>
      )}
    </>
  );
}
