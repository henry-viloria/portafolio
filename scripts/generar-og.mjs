/**
 * Genera la imagen que aparece al compartir el enlace (WhatsApp, LinkedIn, etc.).
 *   node scripts/generar-og.mjs
 * Salida: src/app/opengraph-image.png y src/app/twitter-image.png (1200×630).
 * Usa las fuentes instaladas en Windows (Segoe UI y Consolas).
 */
import { readFile, copyFile } from "node:fs/promises";
import sharp from "sharp";

const W = 1200;
const H = 630;
const portrait = (await readFile("src/assets/og-portrait.png")).toString("base64");

const grid = [];
for (let x = 0; x <= W; x += 60) grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`);
for (let y = 0; y <= H; y += 60) grid.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`);

const sans = "Segoe UI, Arial, sans-serif";
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glow" cx="0.2" cy="0.1" r="0.8">
      <stop offset="0" stop-color="#60a5fa" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#60a5fa" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.6" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.75"/>
    </linearGradient>
    <clipPath id="clip"><rect x="790" y="77" width="340" height="476" rx="18"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" fill="#000"/>
  <g stroke="#ffffff" stroke-opacity="0.045" stroke-width="1">${grid.join("")}</g>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <text x="64" y="108" font-family="Consolas, monospace" font-size="22">
    <tspan fill="#60a5fa">➜</tspan><tspan fill="#a1a1aa" dx="12">henry@portafolio</tspan><tspan fill="#52525b" dx="12">~</tspan><tspan fill="#e4e4e7" dx="12">whoami</tspan>
  </text>

  <g font-family="${sans}" font-weight="700" font-size="56" letter-spacing="-1.6">
    <text x="62" y="210" fill="#71717a">Software a la medida</text>
    <text x="62" y="276" fill="#ffffff">con .NET, Angular e IA</text>
    <text x="62" y="342" fill="#ffffff">que automatiza procesos.</text>
  </g>

  <text x="64" y="410" font-family="${sans}" font-size="23" fill="#a1a1aa">Sistemas web, automatización e integración de IA</text>
  <text x="64" y="442" font-family="${sans}" font-size="23" fill="#a1a1aa">para negocios, empresas y proyectos.</text>

  <rect x="64" y="500" width="3" height="66" fill="#60a5fa" fill-opacity="0.7"/>
  <text x="84" y="528" font-family="${sans}" font-weight="700" font-size="28" fill="#ffffff">Henry Viloria</text>
  <text x="84" y="560" font-family="${sans}" font-size="20" fill="#a1a1aa">Desarrollador Full Stack · Barranquilla, Colombia</text>

  <g clip-path="url(#clip)">
    <image x="790" y="77" width="340" height="476" preserveAspectRatio="xMidYMin slice" href="data:image/png;base64,${portrait}"/>
    <rect x="790" y="77" width="340" height="476" fill="url(#fade)"/>
  </g>
  <rect x="790.5" y="77.5" width="339" height="475" rx="18" fill="none" stroke="#3f3f46"/>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("src/app/opengraph-image.png");
await copyFile("src/app/opengraph-image.png", "src/app/twitter-image.png");
console.log("✓ src/app/opengraph-image.png y twitter-image.png");
