// Genera los PDF del CV (técnico y RRHH) en public/descargas/ con el formato de una columna.
// Requiere el servidor de desarrollo corriendo (npm run dev) y Microsoft Edge o Chrome.
//
//   node scripts/generar-cv.mjs https://tu-portafolio.vercel.app
//
// Opcional: --archivo datos.json --salida "CV.pdf"  → imprime otros datos con el mismo formato.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : undefined;
};
const archivo = opt("archivo");
const salida = opt("salida");
const portfolio = args[0] ?? process.env.SITE_URL ?? "";
const base = process.env.CV_BASE ?? "http://localhost:3000";

const browsers = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const browser = process.env.CHROME_PATH ?? browsers.find((b) => existsSync(b));
if (!browser) throw new Error("No se encontró Edge ni Chrome. Indica la ruta con CHROME_PATH.");

function print(url, out) {
  const profile = mkdtempSync(join(tmpdir(), "cv-pdf-"));
  try {
    execFileSync(browser, [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000",
      `--user-data-dir=${profile}`,
      `--print-to-pdf=${out}`,
      url,
    ], { stdio: "ignore" });
  } finally {
    rmSync(profile, { recursive: true, force: true });
  }
  if (!existsSync(out)) throw new Error(`No se generó ${out}`);
  console.log("✓", out);
}

const q = (o) => new URLSearchParams(Object.entries(o).filter(([, v]) => v)).toString();

if (archivo) {
  print(`${base}/cv-imprimir/archivo?${q({ archivo: resolve(archivo) })}`, resolve(salida ?? "CV.pdf"));
} else {
  const dir = resolve("public/descargas");
  mkdirSync(dir, { recursive: true });
  print(`${base}/cv-imprimir/tecnico?${q({ portafolio: portfolio })}`, join(dir, "Henry-Viloria-CV.pdf"));
  print(`${base}/cv-imprimir/rrhh?${q({ portafolio: portfolio })}`, join(dir, "Henry-Viloria-CV-RRHH.pdf"));
}
