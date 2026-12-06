import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { projects } from "@/content";
import { BackLink, ProjectCover, ProjectLogo, StatusBadge, ToneLabel } from "@/components/ProjectBits";
import CompanyLogo from "@/components/CompanyLogo";
import Gallery from "@/components/Gallery";
import Icon, { type IconName } from "@/components/Icon";
import Rich from "@/components/Rich";
import { galleryItems } from "@/lib/media";
import { toneStyle } from "@/lib/tone";

type Props = { params: Promise<{ slug: string }> };

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: plain(p.summary), alternates: { canonical: `/projects/${p.slug}` } };
}

/** Sección numerada: título a la izquierda, contenido a la derecha. */
function Section({ n, title, icon, children }: { n: number; title: string; icon: IconName; children: ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-zinc-900/80 py-14 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
      <div>
        <p className="flex items-center gap-2 font-mono text-xs text-zinc-600">
          <Icon name={icon} className="h-4 w-4 text-accent" />
          {String(n).padStart(2, "0")}
        </p>
        <h2 className="mt-3 text-lg font-semibold tracking-tight text-white">{title}</h2>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 leading-relaxed text-zinc-400">
      {items.map((it) => (
        <li key={it} className="flex gap-3">
          <span aria-hidden className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-accent" />
          <span>
            <Rich text={it} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="space-y-5">
      {items.map((it, i) => (
        <li key={it} className="flex gap-4 leading-relaxed text-zinc-400">
          <span className="w-6 shrink-0 pt-[0.15em] font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
          <span>
            <Rich text={it} />
          </span>
        </li>
      ))}
    </ol>
  );
}

function Cards({ items }: { items: { title: string; text: string; icon?: IconName }[] }) {
  return (
    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {items.map((c) => (
        <div key={c.title}>
          <h3 className="flex items-center gap-2.5 font-medium text-zinc-100">
            {c.icon && <Icon name={c.icon} className="h-4 w-4 shrink-0 text-accent" />}
            {c.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            <Rich text={c.text} />
          </p>
        </div>
      ))}
    </div>
  );
}

/** Tecnologías agrupadas por categoría. */
function TechGroups({ groups }: { groups: { label: string; items: string; icon?: IconName }[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
      {groups.map((g) => (
        <div key={g.label}>
          <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
            <Icon name={g.icon ?? "layers"} className="h-3.5 w-3.5 text-accent" />
            {g.label}
          </dt>
          <dd className="mt-3 flex flex-wrap gap-2">
            {g.items.split(",").map((t) => (
              <span key={t} className="rounded-md border border-zinc-800 bg-zinc-900/50 px-2.5 py-1 text-sm text-zinc-200">
                {t.trim()}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const gallery = galleryItems(p);

  const sections = [
    p.context.length > 0 && {
      title: "Contexto",
      icon: "compass",
      body: (
        <div className="space-y-4 text-[1.05rem] leading-relaxed text-zinc-400">
          {p.context.map((c) => (
            <p key={c}>
              <Rich text={c} />
            </p>
          ))}
        </div>
      ),
    },
    p.flow?.length && { title: "Cómo funciona", icon: "steps", body: <Steps items={p.flow} /> },
    gallery.length > 0 && { title: "Imágenes", icon: "image", body: <Gallery items={gallery} /> },
    p.contributions.length > 0 && { title: "Qué hice", icon: "wrench", body: <Cards items={p.contributions} /> },
    p.decisions?.length && { title: "Decisiones de diseño", icon: "idea", body: <Cards items={p.decisions} /> },
    p.stack.length > 0 && { title: "Tecnologías", icon: "code", body: <TechGroups groups={p.stack} /> },
    (p.impact.length > 0 || (p.comparison?.length ?? 0) > 0) && {
      title: "Resultados",
      icon: "trend",
      body: (
        <>
          {p.comparison && p.comparison.length > 0 && (
            <div className="mb-8">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[30rem] text-left text-sm">
                  <thead className="text-[11px] uppercase tracking-[0.12em] text-zinc-600">
                    <tr className="border-b border-zinc-900">
                      <th className="py-3 pr-4 font-medium">Tarea</th>
                      <th className="py-3 pr-4 font-medium">Antes</th>
                      <th className="py-3 font-medium text-accent">Con la solución</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900/70">
                    {p.comparison.map((r) => (
                      <tr key={r.task}>
                        <td className="py-3 pr-4 text-zinc-300">{r.task}</td>
                        <td className="py-3 pr-4 text-zinc-500">{r.before}</td>
                        <td className="py-3 text-zinc-100">{r.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {p.comparisonNote && <p className="mt-3 text-xs italic text-zinc-600">{p.comparisonNote}</p>}
            </div>
          )}
          {p.impact.length > 0 && <Bullets items={p.impact} />}
        </>
      ),
    },
    p.challenges.length > 0 && { title: "Problemas resueltos", icon: "shield", body: <Bullets items={p.challenges} /> },
    p.learnings.length > 0 && { title: "Aprendizajes", icon: "book", body: <Bullets items={p.learnings} /> },
    p.nextSteps?.length && { title: "Lo que sigue", icon: "rocket", body: <Bullets items={p.nextSteps} /> },
  ].filter(Boolean) as { title: string; icon: IconName; body: ReactNode }[];

  const facts: [string, ReactNode][] = [
    [
      "Empresa",
      <CompanyLogo key="c" company={p.company} size={18} withName />,
    ],
    ["Periodo", p.period],
    ["Rol", p.role],
    ["Tipo", p.kind],
  ];

  return (
    <article style={toneStyle(p.tone)} className="mx-auto max-w-5xl px-6 py-20">
      <BackLink href="/projects" label="Todos los proyectos" />

      {/* Cabecera */}
      <header className="pb-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <ToneLabel project={p} />
          <StatusBadge status={p.status} />
        </div>
        <div className="mt-5 flex items-center gap-5">
          <ProjectLogo project={p} size={56} />
          <h1 className="min-w-0 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">{p.name}</h1>
        </div>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-zinc-300">
          <Rich text={p.summary} strongClassName="font-normal text-white" />
        </p>
        {p.link && (
          <a
            href={p.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-10 items-center rounded-full bg-white px-4 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
          >
            {p.link.label} ↗
          </a>
        )}
        {p.tags.length > 0 && (
          <ul aria-label="Tecnologías" className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1 font-mono text-xs text-zinc-200">
                {t}
              </li>
            ))}
          </ul>
        )}
        <ProjectCover project={p} className="mt-12 rounded-xl border border-zinc-900" />
      </header>

      {/* Ficha */}
      <dl className="grid grid-cols-2 gap-6 border-y border-zinc-900 py-6 md:grid-cols-4">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-zinc-600">{k}</dt>
            <dd className="mt-1.5 text-sm text-zinc-200">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Cifras */}
      {p.metrics && p.metrics.length > 0 && (
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-12 md:grid-cols-4">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <p className="font-mono text-3xl font-bold tracking-tight text-accent">{m.value}</p>
              <p className="mt-2 text-xs text-zinc-500">{m.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Secciones */}
      <div className="mt-4">
        {sections.map((s, i) => (
          <Section key={s.title} n={i + 1} title={s.title} icon={s.icon}>
            {s.body}
          </Section>
        ))}
      </div>

      {p.note && <p className="border-t border-zinc-900 pt-8 text-sm italic text-zinc-600">{p.note}</p>}

      {/* Siguiente proyecto */}
      {next && (
        <Link
          href={`/projects/${next.slug}`}
          style={toneStyle(next.tone)}
          className="group mt-14 flex items-center justify-between gap-6 border-t border-zinc-900 pt-8"
        >
          <div className="min-w-0">
            <p className="text-xs text-zinc-500">Siguiente proyecto</p>
            <p className="mt-2 text-xl font-semibold text-white transition-colors group-hover:text-accent">
              {next.name}
            </p>
          </div>
          <span className="shrink-0 text-2xl text-accent transition-transform group-hover:translate-x-1">→</span>
        </Link>
      )}
    </article>
  );
}
