import Link from "next/link";
import Image from "next/image";
import { tones, type Project, type ProjectStatus } from "@/content";
import CompanyLogo from "@/components/CompanyLogo";
import Icon from "@/components/Icon";
import ProjectArt from "@/components/ProjectArt";
import Rich from "@/components/Rich";
import { hasFile } from "@/lib/media";
import { toneStyle } from "@/lib/tone";

/** Portada: la imagen propia si existe; si no, la ilustración. */
export function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
  const own = project.cover && hasFile(project.cover);
  if (!own && !project.art) return null;
  return (
    <div className={`aspect-[8/5] overflow-hidden ${className}`}>
      {own ? (
        <Image
          src={project.cover!}
          alt={`Portada de ${project.name}`}
          width={1600}
          height={1000}
          className="h-full w-full object-cover"
        />
      ) : (
        <ProjectArt name={project.art!} />
      )}
    </div>
  );
}

const STATUS: Record<ProjectStatus, { label: string; dot: string }> = {
  live: { label: "En producción", dot: "bg-emerald-400" },
  "in-use": { label: "En uso", dot: "bg-sky-400" },
  wip: { label: "En desarrollo", dot: "bg-amber-400" },
  archived: { label: "Archivado", dot: "bg-zinc-500" },
};

export function StatusBadge({ status }: { status?: ProjectStatus }) {
  if (!status) return null;
  const s = STATUS[status];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

/** Área del proyecto: icono + nombre, en su color. */
export function ToneLabel({ project }: { project: Project }) {
  if (!project.tone) return null;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
      {project.icon && <Icon name={project.icon} className="h-3.5 w-3.5" />}
      {tones[project.tone].label}
    </span>
  );
}

/** Tarjeta de proyecto (portada y listado). */
export function ProjectCard({ project: p, summary = false }: { project: Project; summary?: boolean }) {
  return (
    <article style={toneStyle(p.tone)} className="group relative flex h-full flex-col">
      <ProjectCover
        project={p}
        className="rounded-xl border border-zinc-900 transition-colors duration-300 group-hover:border-accent/40"
      />
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
        <ToneLabel project={p} />
        <span className="text-xs text-zinc-500">
          <CompanyLogo company={p.company} size={14} withName />
        </span>
        <StatusBadge status={p.status} />
      </div>
      <h3 className="mt-2.5 text-lg font-semibold leading-snug text-white">
        {/* El enlace se estira sobre toda la tarjeta */}
        <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {p.name}
        </Link>
      </h3>
      {summary && (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">
          <Rich text={p.summary} strongClassName="font-normal text-zinc-200" />
        </p>
      )}
      {p.tags.length > 0 && (
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-zinc-500">
          {p.tags.slice(0, 4).join(" · ")}
          {p.tags.length > 4 && <span className="text-zinc-600"> · +{p.tags.length - 4}</span>}
        </p>
      )}
      <span className="mt-auto pt-4 text-sm text-zinc-500 transition-colors group-hover:text-accent">
        Ver caso →
      </span>
    </article>
  );
}

/** Logo del proyecto; si no hay, su icono; si tampoco, sus iniciales. */
export function ProjectLogo({ project, size = 48 }: { project: Project; size?: number }) {
  if (project.logo) {
    return (
      <Image
        src={project.logo}
        alt={`Logo de ${project.name}`}
        width={size}
        height={size}
        unoptimized={project.logo.endsWith(".svg")}
        className="rounded-lg object-contain"
        style={{ width: size, height: size }}
      />
    );
  }
  if (project.icon) {
    return (
      <div
        className="flex shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"
        style={{ width: size, height: size }}
      >
        <Icon name={project.icon} className="h-1/2 w-1/2" />
      </div>
    );
  }
  const initials =
    project.initials ??
    project.name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  return (
    <div
      aria-hidden
      className="flex items-center justify-center rounded-xl bg-accent/10 font-mono font-bold text-accent"
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials}
    </div>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="no-print group mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
    >
      <span className="transition-transform group-hover:-translate-x-1">←</span>
      {label}
    </Link>
  );
}
