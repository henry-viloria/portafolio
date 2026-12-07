"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/content";

export default function Header() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/[0.06] bg-black/75 backdrop-blur-xl">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="shrink-0 text-lg font-semibold tracking-[-0.04em] text-zinc-100 transition-colors hover:text-white"
        >
          {site.name}
        </Link>

        <div className="flex items-center gap-1 rounded-full border border-white/[0.06] bg-zinc-950/80 p-1 md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              // En celular, "Inicio" se oculta: el nombre ya lleva al inicio y así cabe el menú.
              className={`${item.href === "/" ? "hidden sm:inline-block" : ""} rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                isActive(item.href) ? "bg-white text-black" : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/#contacto"
          className="hidden h-10 shrink-0 items-center rounded-full bg-white px-4 text-sm font-medium text-black transition-colors hover:bg-zinc-200 sm:inline-flex"
        >
          Contacto
        </Link>
      </nav>
    </header>
  );
}
