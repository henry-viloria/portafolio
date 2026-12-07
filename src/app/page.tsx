import Link from "next/link";
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { contact, hero, profile, projects, services, site, workProcess } from "@/content";
import Icon from "@/components/Icon";
import { ProjectCard } from "@/components/ProjectBits";
import TerminalPrompt from "@/components/TerminalPrompt";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";
import Rich from "@/components/Rich";
import { FileText, Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Home() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="hero-bg">
          <div className="hero-grid" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-16 md:pb-24 md:pt-24">
          <TerminalPrompt />

          <div className="mt-7 flex items-start justify-between gap-12">
            <div className="min-w-0">
              <h1 className="max-w-4xl text-[2.6rem] font-bold leading-[1.06] tracking-[-0.04em] sm:text-6xl md:text-7xl">
                {hero.title.map((line, i) => (
                  <Fragment key={i}>
                    <span
                      className={`word ${line.muted ? "text-zinc-500" : "text-white"}`}
                      style={delay(120 + i * 110)}
                    >
                      {line.text}
                    </span>
                    {i < hero.title.length - 1 && <br />}
                  </Fragment>
                ))}
              </h1>

              <div className="up mt-9 max-w-xl" style={delay(480)}>
                <p className="text-lg leading-relaxed text-zinc-400 md:text-xl">
                  <Rich text={hero.intro} strongClassName="font-normal text-zinc-200" />
                </p>

                {hero.badge && (
                  <div className="mt-7 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1.5 border-l border-accent/50 py-1 pl-4">
                    <p className="text-[11px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-zinc-400">
                      {hero.badge.label}{" "}
                      {hero.badge.links.map((l, i) => (
                        <Fragment key={l.text}>
                          {i > 0 && <span className="mx-1.5 text-zinc-600">·</span>}
                          {!l.url ? (
                            <span className="text-zinc-100">{l.text}</span>
                          ) : (
                          <a
                            href={l.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group text-zinc-100 transition-colors hover:text-accent"
                          >
                            {l.text}
                            <span className="ml-1 inline-block text-[13px] text-zinc-600 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                              ↗
                            </span>
                          </a>
                          )}
                        </Fragment>
                      ))}
                    </p>
                  </div>
                )}
              </div>

              <div className="up mt-9 flex flex-wrap items-center gap-3 font-mono text-[13px]" style={delay(600)}>
                {hero.ctas.map((cta) => (
                  <Link
                    key={cta.label}
                    href={cta.href}
                    className={`group inline-flex h-11 items-center gap-2 rounded-md border px-4 transition-colors ${
                      cta.primary
                        ? "border-zinc-800/90 bg-zinc-950/80 text-zinc-300 hover:border-zinc-700 hover:text-white"
                        : "border-zinc-900 bg-zinc-950/45 text-zinc-500 hover:border-zinc-800 hover:text-zinc-300"
                    }`}
                  >
                    <span className="text-accent">➜</span>
                    <span>{cta.label}</span>
                    <span className="h-px w-7 origin-left scale-x-0 bg-accent/60 transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                ))}
              </div>
            </div>

            <figure className="up mt-2 hidden shrink-0 lg:block" style={delay(360)}>
              <div className="frame">
                <div className="portrait-fade h-[17.5rem] w-[12.5rem] overflow-hidden rounded-t-xl border border-zinc-800">
                  <Image
                    src={site.portrait}
                    alt={`Retrato de ${site.name}`}
                    width={400}
                    height={560}
                    priority
                    unoptimized={site.portrait.endsWith(".svg")}
                    className="h-full w-full object-cover brightness-105 contrast-110 grayscale"
                  />
                </div>
              </div>
              <figcaption className="mt-3.5 text-base font-extrabold uppercase tracking-[0.04em] text-white">
                {site.name}
              </figcaption>
            </figure>
          </div>

          <div
            className={`up mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-zinc-800/70 pt-9 ${
              hero.stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
            }`}
            style={delay(720)}
          >
            {hero.stats.map((s) => (
              <div key={s.label}>
                <p className="font-mono text-2xl font-bold tabular-nums tracking-tight text-white md:text-[1.9rem]">
                  <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Servicios ────────────────────────────────────── */}
      <section id="servicios" className="scroll-mt-20 border-t border-zinc-800/90">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Reveal>
            <p className="kicker">{services.kicker}</p>
            <h2 className="mt-3.5 max-w-2xl text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              {services.title}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {services.items.map((s, i) => (
              <Reveal key={s.title} delay={i * 80} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-6 transition-colors hover:border-zinc-700">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10">
                    <Icon name={s.icon} className="h-5 w-5 text-accent" />
                  </span>
                  <h3 className="mt-5 text-[1.08rem] font-extrabold leading-snug tracking-[-0.01em] text-white">{s.title}</h3>
                  <p className="mt-2.5 flex-1 text-[0.92rem] leading-relaxed text-zinc-400">{s.text}</p>
                  <Link
                    href={s.proof.href}
                    className="group mt-6 inline-flex items-center gap-2 border-t border-zinc-800/80 pt-4 text-[0.85rem] text-zinc-500 transition-colors hover:text-zinc-200"
                  >
                    <span>
                      Caso real: <span className="font-semibold text-zinc-300 group-hover:text-white">{s.proof.label}</span>
                    </span>
                    <span className="text-accent/80 transition-transform group-hover:translate-x-[3px]">→</span>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Perfil ───────────────────────────────────────── */}
      <div className="border-t border-zinc-800/90 bg-[#030303]">
        <section id="perfil" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Reveal>
            <div className="grid items-end gap-8 md:grid-cols-[minmax(0,0.82fr)_minmax(18rem,0.48fr)] md:gap-14">
              <div>
                <p className="kicker">{profile.kicker}</p>
                <h2 className="mt-3.5 max-w-[39rem] text-[clamp(1.85rem,3.2vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  {profile.title}
                </h2>
              </div>
              <p className="max-w-[31rem] text-[clamp(1rem,1.25vw,1.14rem)] leading-relaxed text-zinc-400">
                {profile.intro}
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-12 md:mt-14" delay={80}>
            <div className="grid items-start gap-8 md:grid-cols-[minmax(18rem,0.9fr)_minmax(0,1.1fr)] md:gap-12">
              <div className="border-l-2 border-accent/80 pl-5">
                <Icon name={profile.specialty.icon} className="mb-4 h-6 w-6 text-accent" />
                <span className="font-mono text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-accent/80">
                  {profile.specialty.label}
                </span>
                <strong className="mt-3 block text-[clamp(1.18rem,2vw,1.55rem)] font-extrabold leading-tight tracking-[-0.015em] text-white">
                  {profile.specialty.title}
                </strong>
                <p className="mt-2 max-w-[27rem] text-[0.92rem] leading-relaxed text-zinc-400">
                  {profile.specialty.text}
                </p>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                {profile.lanes.map((lane) => (
                  <div key={lane.title}>
                    <Icon name={lane.icon} className="mb-3 h-5 w-5 text-zinc-500" />
                    <h3 className="text-[1.02rem] font-extrabold tracking-[-0.01em] text-white">{lane.title}</h3>
                    <p className="mt-2 max-w-[18rem] text-[0.9rem] leading-relaxed text-zinc-400">{lane.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-12 md:mt-14" delay={120}>
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4">
              <p className="kicker">{profile.proofKicker}</p>
              <div className="flex flex-wrap gap-x-7 gap-y-3">
                {profile.proof.map((p) => (
                  <p key={p.name} className="inline-flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
                    <strong className="text-[0.92rem] font-extrabold text-zinc-100">{p.name}</strong>
                    <span className="text-[0.86rem] text-zinc-400">{p.text}</span>
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-10" delay={160}>
            <div className="flex flex-wrap gap-x-8 gap-y-5">
              {[
                { href: "/projects", label: "Ver proyectos" },
                { href: "/cv", label: "Ver CV" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group inline-flex items-center gap-2 text-[0.95rem] font-extrabold text-zinc-100"
                >
                  {l.label}
                  <span className="text-accent/80 transition-transform group-hover:translate-x-[3px]">→</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </section>
      </div>

      {/* ─── Proyectos destacados ─────────────────────────── */}
      <section id="proyectos" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">Proyectos</p>
              <h2 className="mt-3.5 max-w-2xl text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                Casos reales, en producción y en uso.
              </h2>
            </div>
            <Link href="/projects" className="group inline-flex items-center gap-2 text-[0.95rem] font-extrabold text-zinc-100">
              Ver todos
              <span className="text-accent/80 transition-transform group-hover:translate-x-[3px]">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── Cómo trabajo ─────────────────────────────────── */}
      <div className="border-y border-zinc-800/90 bg-[#030303]">
        <section id="como-trabajo" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <Reveal>
            <p className="kicker">{workProcess.kicker}</p>
            <h2 className="mt-3.5 max-w-2xl text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              {workProcess.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {workProcess.steps.map((st, i) => (
              <Reveal key={st.title} delay={i * 80}>
                <div className="border-t border-zinc-800 pt-5">
                  <span className="font-mono text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-[1.02rem] font-extrabold tracking-[-0.01em] text-white">{st.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-zinc-400">{st.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* ─── Contacto ─────────────────────────────────────── */}
      <section id="contacto" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-12 pt-16 md:pt-24">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] md:gap-14">
            <div>
              <p className="kicker">{contact.kicker}</p>
              <h2 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight text-white md:text-4xl md:leading-tight">
                {contact.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">{contact.text}</p>
              <a
                href={`mailto:${site.email}`}
                className="group mt-8 inline-flex max-w-full items-center gap-3 break-all text-xl font-semibold tracking-tight text-white sm:text-2xl"
              >
                <span className="decoration-zinc-700 underline-offset-8 group-hover:underline">{site.email}</span>
                <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
              </a>
              <div className="mt-5 flex gap-3">
                {[
                  { label: "Email", href: `mailto:${site.email}`, Ico: Mail },
                  ...(site.phone ? [{ label: "Teléfono", href: `tel:${site.phone.replace(/\s/g, "")}`, Ico: Phone }] : []),
                  ...site.socials.map((so) => ({ label: so.label, href: so.url, Ico: so.label === "GitHub" ? Github : Linkedin })),
                ].map(({ label, href, Ico }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 text-zinc-300 transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <Ico className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid content-start gap-4">
              {site.phone && (
                <div className="rounded-2xl border border-accent/40 bg-accent/[0.06] p-6">
                  <h3 className="text-lg font-extrabold tracking-[-0.01em] text-white">{contact.client.title}</h3>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-zinc-400">{contact.client.text}</p>
                  <a
                    href={`https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(contact.client.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-zinc-100 px-4 text-sm font-semibold text-black transition-colors hover:bg-white"
                  >
                    <MessageCircle className="h-[18px] w-[18px]" strokeWidth={2} />
                    {contact.client.button}
                  </a>
                </div>
              )}
              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-6">
                <h3 className="text-lg font-extrabold tracking-[-0.01em] text-white">{contact.recruiter.title}</h3>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-zinc-400">{contact.recruiter.text}</p>
                <Link
                  href="/cv"
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-700 px-4 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                >
                  <FileText className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  {contact.recruiter.button}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
