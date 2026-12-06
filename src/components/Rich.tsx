import Link from "next/link";

/** Pinta un texto convirtiendo **así** en <strong> y [texto](/ruta) en enlace. */
export default function Rich({
  text,
  strongClassName = "font-semibold text-zinc-100",
}: {
  text: string;
  strongClassName?: string;
}) {
  const parts = text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*(.+)\*\*$/);
        if (bold)
          return (
            <strong key={i} className={strongClassName}>
              {bold[1]}
            </strong>
          );
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls = "font-medium text-accent underline-offset-4 hover:underline";
          return href.startsWith("/") ? (
            <Link key={i} href={href} className={cls}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
              {label}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}
