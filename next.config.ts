import type { NextConfig } from "next";

// URL pública del sitio (SEO, sitemap, enlaces del CV).
// - En Vercel se toma sola de VERCEL_PROJECT_PRODUCTION_URL (p. ej. henry-viloria.vercel.app).
// - Si algún día compras un dominio, define SITE_URL=https://tu-dominio en Vercel y listo.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

const nextConfig: NextConfig = {
  env: { SITE_URL: siteUrl },
};

export default nextConfig;
