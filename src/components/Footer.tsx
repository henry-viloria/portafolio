import { site } from "@/content";

export default function Footer() {
  return (
    <footer className="no-print mt-20 border-t border-zinc-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex items-center gap-5 text-sm">
          {site.socials.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 transition-colors hover:text-zinc-200"
            >
              {s.label}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="text-zinc-500 transition-colors hover:text-zinc-200">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
