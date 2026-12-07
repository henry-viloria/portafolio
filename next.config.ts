import type { NextConfig } from "next";

// URL pública del sitio (SEO, sitemap, vistas previas al compartir).
// - En Vercel se usa la dirección elegida: henry-viloria.vercel.app.
// - Si algún día compras un dominio, define SITE_URL=https://tu-dominio en Vercel y listo.
const PUBLIC_URL = "https://henry-viloria.vercel.app";
const siteUrl = process.env.SITE_URL ?? (process.env.VERCEL ? PUBLIC_URL : "http://localhost:3000");

const nextConfig: NextConfig = {
  env: { SITE_URL: siteUrl },
};

export default nextConfig;
