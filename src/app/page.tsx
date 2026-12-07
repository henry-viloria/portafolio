import Link from "next/link";
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { contact, hero, profile, projects, site } from "@/content";
import Icon from "@/components/Icon";
import { ProjectCard } from "@/components/ProjectBits";
import TerminalPrompt from "@/components/TerminalPrompt";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";
import Rich from "@/components/Rich";
import ServicesCatalog from "@/components/ServicesCatalog";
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
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
          <Reveal>
            <ServicesCatalog />
          </Reveal>
        </div>
      </section>

      {/* ─── Proyectos destacados ─────────────────────────── */}
      <div className="border-t border-zinc-800/90">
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
      </div>

      {/* ─── Sobre mí ─────────────────────────────────────── */}
      <div className="border-y border-zinc-800/90 bg-[#030303]">
        <section id="sobre-mi" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 md:py-20">
          <Reveal>
            <div className="grid gap-10 md:grid-cols-2 md:gap-14">
              <div>
                <p className="kicker">{profile.kicker}</p>
                <h2 className="mt-3.5 max-w-[34rem] text-[clamp(1.85rem,3.2vw,2.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  {profile.title}
                </h2>
                <p className="mt-5 max-w-[34rem] text-[1rem] leading-relaxed text-zinc-400">{profile.bio}</p>
                <p className="mt-5 inline-flex max-w-[34rem] flex-wrap items-baseline gap-x-2 gap-y-1 rounded-xl border border-zinc-800/90 bg-zinc-950/60 px-4 py-2.5 text-[0.86rem]">
                  <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {profile.learning.label}
                  </span>
                  <span className="text-zinc-300">{profile.learning.text}</span>
                </p>
                <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
                  <Link href="/cv" className="group inline-flex items-center gap-2 text-[0.95rem] font-extrabold text-zinc-100">
                    Ver CV
                    <span className="text-accent/80 transition-transform group-hover:translate-x-[3px]">→</span>
                  </Link>
                  <a
                    href="/descargas/Henry-Viloria-CV.pdf"
                    download="CV - Henry Viloria.pdf"
                    className="group inline-flex items-center gap-2 text-[0.95rem] font-extrabold text-zinc-100"
                  >
                    Descargar CV
                    <span className="text-accent/80 transition-transform group-hover:translate-y-[2px]">↓</span>
                  </a>
                </div>
              </div>

              <div className="grid content-start gap-6">
                {profile.strengths.map((s) => (
                  <div key={s.title} className="flex gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10">
                      <Icon name={s.icon} className="h-5 w-5 text-accent" />
                    </span>
                    <div>
                      <h3 className="text-[1.02rem] font-extrabold tracking-[-0.01em] text-white">{s.title}</h3>
                      <p className="mt-1 text-[0.9rem] leading-relaxed text-zinc-400">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-12" delay={80}>
            <div className="grid grid-cols-2 gap-x-5 gap-y-6 border-t border-zinc-800/80 pt-8 sm:gap-x-8 lg:grid-cols-5">
              {profile.stack.map((g) => (
                <div key={g.label}>
                  <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-zinc-500">{g.label}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {g.items.map((t) => (
                      <span key={t} className="badge">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      </div>

      {/* ─── Contacto ─────────────────────────────────────── */}
      <section id="contacto" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-12 pt-16 md:pt-20">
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
