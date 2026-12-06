"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import Icon from "@/components/Icon";
import Rich from "@/components/Rich";

export type GalleryItem = { src: string; alt: string; caption?: string; group?: string; ready: boolean };

/** Marco tipo ventana para cada captura. */
function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 transition-colors group-hover/shot:border-accent/50">
      <div className="flex h-6 items-center gap-1.5 border-b border-zinc-900 bg-zinc-900/60 px-3">
        <span className="h-2 w-2 rounded-full bg-zinc-700" />
        <span className="h-2 w-2 rounded-full bg-zinc-700" />
        <span className="h-2 w-2 rounded-full bg-zinc-700" />
      </div>
      {children}
    </div>
  );
}

/**
 * Capturas del proyecto, agrupadas por módulo.
 * - Con grupos (módulos): cada uno se despliega al hacer clic y muestra su resumen.
 * - La primera de cada grupo va a todo el ancho; las demás, en dos columnas.
 * - Al hacer clic se abre un visor con flechas y teclado.
 * - Las pendientes (sin archivo) solo llegan aquí en desarrollo.
 */
export default function Gallery({ items, summaries }: { items: GalleryItem[]; summaries?: Record<string, string> }) {
  const ready = items.filter((g) => g.ready);
  const [open, setOpen] = useState<number | null>(null);

  const groups: { name?: string; items: GalleryItem[] }[] = [];
  for (const g of items) {
    const last = groups[groups.length - 1];
    if (last && last.name === g.group) last.items.push(g);
    else groups.push({ name: g.group, items: [g] });
  }

  const move = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + ready.length) % ready.length)),
    [ready.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, move]);

  const current = open === null ? null : ready[open];
  const hasGroups = groups.some((g) => g.name);

  const renderGrid = (grp: { items: GalleryItem[] }) => (
    <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
      {grp.items.map((g, i) => {
        const wide = i === 0;
        return (
          <figure key={g.src} className={wide ? "sm:col-span-2" : ""}>
            {g.ready ? (
              <button
                type="button"
                onClick={() => setOpen(ready.indexOf(g))}
                className="group/shot block w-full cursor-zoom-in text-left"
                aria-label={`Ampliar: ${g.alt}`}
              >
                <Frame>
                  {wide ? (
                    <Image
                      src={g.src}
                      alt={g.alt}
                      width={1600}
                      height={800}
                      sizes="(min-width: 768px) 720px, 100vw"
                      className="h-auto w-full"
                    />
                  ) : (
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={g.src}
                        alt={g.alt}
                        fill
                        sizes="(min-width: 768px) 360px, 100vw"
                        className="object-contain"
                      />
                    </div>
                  )}
                </Frame>
              </button>
            ) : (
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-800 p-6 text-center">
                <Icon name="image" className="h-6 w-6 text-zinc-600" />
                <p className="max-w-xs text-sm text-zinc-400">{g.alt}</p>
                <p className="break-all font-mono text-[11px] text-zinc-600">public{g.src}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-zinc-700">
                  Pendiente · solo visible en desarrollo
                </p>
              </div>
            )}
            {g.ready && (
              <figcaption className="mt-2.5 text-xs leading-relaxed text-zinc-500">{g.caption ?? g.alt}</figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );

  return (
    <>
      <div className={hasGroups ? "divide-y divide-zinc-900 border-y border-zinc-900" : "space-y-12"}>
        {groups.map((grp, gi) =>
          grp.name ? (
            <details key={grp.name} className="group/acc">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-medium text-zinc-100 transition-colors group-hover/acc:text-white">
                    {grp.name}
                    <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-normal text-accent transition-colors group-hover/acc:border-accent/60">
                      <Icon name="image" className="h-3 w-3" />
                      {grp.items.length} {grp.items.length === 1 ? "imagen" : "imágenes"}
                    </span>
                  </p>
                  {summaries?.[grp.name] && (
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      <Rich text={summaries[grp.name]} />
                    </p>
                  )}
                </div>
                <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent">
                  <span className="group-open/acc:hidden">Ver</span>
                  <span className="hidden group-open/acc:inline">Ocultar</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="h-4 w-4 transition-transform group-open/acc:rotate-180">
                    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </summary>
              <div className="pb-8 pt-1">{renderGrid(grp)}</div>
            </details>
          ) : (
            <div key={gi}>{renderGrid(grp)}</div>
          ),
        )}
      </div>

      {/* Visor */}
      {current && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <div className="flex items-center justify-between px-5 py-4 text-sm text-zinc-400">
            <span className="font-mono text-xs">
              {open + 1} / {ready.length}
              {current.group && <span className="ml-3 text-zinc-300">{current.group}</span>}
            </span>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="rounded-full px-3 py-1 text-zinc-300 hover:bg-zinc-900"
              aria-label="Cerrar"
            >
              Cerrar ✕
            </button>
          </div>
          <div className="relative min-h-0 flex-1 px-4 md:px-16" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div
            className="flex items-center justify-between gap-4 px-5 py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => move(-1)}
              className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-300 hover:border-zinc-600"
              aria-label="Anterior"
            >
              ←
            </button>
            <p className="max-w-3xl text-center text-sm leading-relaxed text-zinc-300">{current.caption ?? current.alt}</p>
            <button
              type="button"
              onClick={() => move(1)}
              className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-300 hover:border-zinc-600"
              aria-label="Siguiente"
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
