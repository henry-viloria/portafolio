import type { Metadata } from "next";
import { projects } from "@/content";
import { BackLink, ProjectCard } from "@/components/ProjectBits";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Casos de estudio: el problema, lo que construí y lo que se logró.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <BackLink href="/" label="Volver al inicio" />
      <div className="mb-16">
        <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">Proyectos</h1>
        <p className="max-w-2xl text-lg text-zinc-400">
          Casos de estudio de mi trabajo: el problema, lo que construí y lo que se logró. Abre cada uno para ver el
          detalle completo.
        </p>
      </div>

      <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} summary />
        ))}
      </div>
    </div>
  );
}
