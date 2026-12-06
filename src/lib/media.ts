import fs from "node:fs";
import path from "node:path";
import type { Project } from "@/content";

export const isDev = process.env.NODE_ENV === "development";

/** ¿Existe el archivo dentro de /public? (se revisa al compilar) */
export function hasFile(src?: string) {
  if (!src || /^https?:\/\//.test(src)) return Boolean(src);
  return fs.existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

/**
 * Imágenes del proyecto. En producción solo las que existen;
 * en desarrollo también las pendientes, para ver qué falta.
 */
export function galleryItems(p: Project) {
  const items = (p.gallery ?? []).map((g) => ({ ...g, ready: hasFile(g.src) }));
  return isDev ? items : items.filter((g) => g.ready);
}
