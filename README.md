# Mi portfolio

Portfolio personal con Next.js 15 + Tailwind CSS: portada con terminal interactiva, proyectos con página de detalle y CV imprimible en PDF.

## Arrancar en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Poner tus datos

**Todo el contenido está en un solo archivo: `src/content.ts`.** No hace falta tocar nada más.

| Qué | Dónde (en `content.ts`) |
|---|---|
| Nombre, email, redes | `site` |
| Color de acento | `site.accentRgb` (formato `"R G B"`) |
| Titular, intro, botones y cifras de la portada | `hero` |
| Respuestas de la terminal (`help`, `whoami`…) | `terminal` |
| Sección "Perfil" | `profile` |
| Bloque de contacto | `contact` |
| Proyectos (tarjetas + página de detalle) | `projects` |
| CV | `cv` |

- Pon `**texto**` para resaltar palabras en blanco/negrita.
- **Foto:** copia tu foto a `public/` (p. ej. `public/portrait.jpg`, vertical, ~800×1120) y cambia `site.portrait`.
- **Logos de proyecto:** cópialos a `public/logos/` y pon `logo: "/logos/mi-logo.png"`. Si no hay logo se muestran las iniciales.
- **Nuevo proyecto:** añade un objeto a `projects` con un `slug` único; su página `/projects/<slug>` se crea sola.

## Comandos de la terminal

`help`, `whoami`, `ls` / `proyectos` (va a Proyectos), `cv` (va al CV), `contact` (abre el email), `sudo …`, `rm …` y `clear`.
Se programan en `src/components/TerminalPrompt.tsx`.

## Publicar (gratis, sin dominio)

1. Sube el proyecto a un repositorio de GitHub (puede ser privado).
2. Entra a [vercel.com](https://vercel.com) con tu cuenta de GitHub → **Add New → Project** → importa el repositorio → **Deploy**.
3. La web queda en `https://<nombre-del-proyecto>.vercel.app`. Cada `git push` la actualiza sola.

La URL del sitio (SEO, sitemap, CV) se toma sola de Vercel; ver `next.config.ts`.
Si algún día compras un dominio, conéctalo en Vercel y define la variable `SITE_URL=https://tu-dominio`.

## Estructura

```
src/
  content.ts              ← tus datos
  app/
    page.tsx              ← portada
    projects/page.tsx     ← listado de proyectos
    projects/[slug]/      ← detalle de cada proyecto
    cv/page.tsx           ← CV (botón "Descargar PDF" = imprimir)
    sitemap.ts, robots.ts ← SEO
  components/             ← cabecera, terminal, contador, animaciones…
```

## CV en PDF

El botón **Descargar PDF** de `/cv` baja `public/descargas/Henry-Viloria-CV.pdf` (o la versión RRHH),
con el formato de una columna. Después de cambiar el CV en `src/content.ts`, vuelve a generarlos:

```powershell
npm run dev
node scripts/generar-cv.mjs https://henry-viloria.vercel.app
```

La URL agrega el enlace al portafolio en el encabezado del PDF. La plantilla está en
`src/app/cv-imprimir/` y solo existe en desarrollo.

## Imagen al compartir el enlace

La vista previa de WhatsApp, LinkedIn, etc. es `src/app/opengraph-image.png` (1200×630).
Para regenerarla después de cambiar el texto o la foto:

```
node scripts/generar-og.mjs
```
