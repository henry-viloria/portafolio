import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { site } from "@/content";

const socialIcons: Record<string, LucideIcon> = { LinkedIn: Linkedin, GitHub: Github };

const iconLink =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white";

export default function Footer() {
  return (
    <footer className="no-print mt-20 border-t border-zinc-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex items-center gap-3">
          {site.socials.map((s) => {
            const Ico = socialIcons[s.label];
            return (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label} className={iconLink}>
                {Ico ? <Ico className="h-4 w-4" /> : <span className="text-xs">{s.label}</span>}
              </a>
            );
          })}
          <a href={`mailto:${site.email}`} aria-label="Email" title={site.email} className={iconLink}>
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
