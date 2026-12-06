import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 font-mono">
      <p className="text-sm text-zinc-500">
        <span className="text-accent">➜</span> ~ cd esta-pagina
      </p>
      <p className="mt-2 text-sm text-zinc-400">no existe: 404</p>
      <Link href="/" className="mt-8 inline-block text-sm text-zinc-300 underline hover:text-white">
        cd ~
      </Link>
    </div>
  );
}
