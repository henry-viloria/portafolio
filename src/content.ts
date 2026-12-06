/**
 * ────────────────────────────────────────────────────────────────
 *  TODO EL CONTENIDO DE LA WEB VIVE AQUÍ.
 *  Cambia los datos y la web se actualiza.
 *
 *  Trucos de formato en los textos:
 *    **palabras**            → se resaltan en blanco/negrita
 *    [texto](/projects/...)  → enlace
 *
 *  Busca "PENDIENTE" para ver los datos que aún faltan.
 * ────────────────────────────────────────────────────────────────
 */

import type { IconName } from "@/components/Icon";
import type { ArtName } from "@/components/ProjectArt";

// ─── Datos generales ────────────────────────────────────────────
const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export const site = {
  name: "Henry Viloria",
  fullName: "Henry de Jesús Viloria",
  // URL pública: la pone Vercel al publicar (ver next.config.ts). Sin dominio pagado.
  domain: siteUrl.replace(/^https?:\/\//, ""),
  url: siteUrl,
  email: "henrimavi123@gmail.com",
  phone: "+57 301 801 3207", // déjalo vacío ("") si no quieres publicarlo en la web
  role: "Desarrollador Full Stack",
  tagline: "Desarrollador Full Stack .NET, Angular e IA",
  description:
    "Portfolio de Henry Viloria: desarrollador full stack (.NET y Angular) en el HIMS de Unisalud (Universidad Nacional de Colombia), que integra Inteligencia Artificial y automatización con n8n en procesos reales de negocio.",
  keywords: [
    "Henry Viloria",
    "Henry de Jesús Viloria",
    "Desarrollador Full Stack",
    "C# .NET",
    "Angular",
    "HIMS",
    "Unisalud",
    "Universidad Nacional de Colombia",
    "ERP salud",
    "n8n",
    "Inteligencia Artificial",
    "Barranquilla",
    "Colombia",
  ],
  // PENDIENTE: copia tu foto a public/ (p. ej. public/portrait.jpg) y cambia la ruta:
  portrait: "/portrait.svg",
  // Color de acento en formato "R G B". Ejemplos:
  //   azul "96 165 250" · violeta "167 139 250" · ámbar "251 191 36" · rosa "244 114 182"
  accentRgb: "96 165 250",
  location: "Barranquilla, Colombia (UTC−5)",
  availability: ["Remoto o presencial en Barranquilla", "Cualquier tipo de contrato"],
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/henry-viloria" },
    // PENDIENTE: { label: "GitHub", url: "https://github.com/tu-usuario" },
  ],
};

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Proyectos", href: "/projects" },
  { label: "CV", href: "/cv" },
];

// ─── Portada ────────────────────────────────────────────────────
export const hero = {
  promptUser: `henry@${site.domain}`,
  initialCommand: "whoami",
  title: [
    { text: "Construyo software:", muted: true },
    { text: "APIs .NET, Angular e IA" },
    { text: "para procesos reales." },
  ],
  intro:
    "Desarrollador full stack con casi 3 años de experiencia. Desarrollo módulos del **HIMS de Unisalud, el ERP de salud de la Universidad Nacional de Colombia,** con C# .NET, Angular y Oracle, y automatizo procesos con **n8n e Inteligencia Artificial** para reducir costos y riesgos operativos.",
  badge: {
    label: "Actualmente en",
    links: [{ text: "QORENOVA SAS" }], // añade url: "https://..." si quieres enlazarla
  } as { label: string; links: { text: string; url?: string }[] } | null,
  ctas: [
    { label: "cd proyectos", href: "/projects", primary: true },
    { label: "contact", href: `mailto:${site.email}`, primary: false },
  ],
  // Cifras reales y verificables. Admite 3 o 4.
  stats: [
    { value: 3, prefix: "~", suffix: "", label: "años de experiencia" },
    { value: 90, prefix: "−", suffix: "%", label: "tiempo para desplegar un back" },
    { value: 17, prefix: "", suffix: "", label: "microservicios con despliegue automático" },
  ],
};

// Respuestas de la terminal interactiva de la portada
export const terminal = {
  help: "comandos: whoami · ls · cv · contact · clear",
  whoami: `${site.name} — ${site.role} (.NET · Angular · IA)`,
  projects: "abriendo proyectos…",
  cv: "abriendo cv…",
  contact: "abriendo el correo…",
  sudo: "permiso denegado. buen intento ;)",
  rm: "aquí no se borra nada.",
  notFound: (cmd: string) => `comando no encontrado: ${cmd} — prueba 'help'`,
};

// Sección de perfil (debajo del hero)
// ─── Logos de empresas ──────────────────────────────────────────
// Archivos en public/logos/. La clave es el inicio del nombre de la empresa.
// wordmark: el logo ya incluye el nombre. ratio: ancho / alto de la imagen.
export const companies: Record<string, { logo: string; ratio: number; wordmark?: boolean }> = {
  QORENOVA: { logo: "/logos/qorenova.png", ratio: 774 / 188, wordmark: true },
  "GIGA IT": { logo: "/logos/giga-it-g.png", ratio: 67 / 68 },
};

// ─── Colores por área ───────────────────────────────────────────
// Cada color identifica un área de trabajo. El azul es el de la marca.
// Formato "R G B". Se usan en proyectos, perfil y evidencia.
export const tones = {
  azul: { rgb: "96 165 250", label: "Backend .NET" },
  verde: { rgb: "52 211 153", label: "Salud" },
  lila: { rgb: "196 181 253", label: "IA y automatización" },
  morado: { rgb: "192 132 252", label: "DevOps" },
  rosa: { rgb: "251 113 133", label: "Frontend" },
} as const;
export type Tone = keyof typeof tones;

export const profile = {
  kicker: "Perfil",
  title: "APIs, datos y automatización con IA.",
  intro:
    "Trabajo desde los requerimientos con el cliente hasta producción. Y cuando veo un proceso repetitivo, propongo automatizarlo: lo hice con los despliegues de mi equipo y con los gastos de viaje.",
  specialty: {
    icon: "server" as IconName,
    tone: "azul" as Tone,
    label: "Especialidad",
    title: "Backend .NET y microservicios",
    text: "C# .NET, Entity Framework, APIs REST, RabbitMQ / MassTransit y SQL (SQL Server y Oracle) en el HIMS de Unisalud, en producción en 4 sedes.",
  },
  lanes: [
    {
      icon: "bot" as IconName,
      tone: "lila" as Tone,
      title: "Automatización con IA",
      text: "Flujos en n8n con agentes de IA, webhooks, bots conversacionales y consultas SQL.",
    },
    { icon: "code" as IconName, tone: "rosa" as Tone, title: "Frontend Angular", text: "Interfaces en Angular y TypeScript conectadas a APIs REST." },
  ],
  proofKicker: "Evidencia corta",
  proof: [
    { name: "QORENOVA", text: "HIMS de Unisalud · U. Nacional", tone: "verde" as Tone },
    { name: "GIGA IT", text: "bot de gastos para 200+ empleados", tone: "lila" as Tone },
    { name: "Iniciativa propia", text: "despliegues de 10–20 min a ~1 min", tone: "morado" as Tone },
  ],
};

export const contact = {
  kicker: "Contacto",
  title: "Hablemos si hay un producto real que construir.",
  text: "APIs en .NET, interfaces en Angular, automatización con n8n e IA. Barranquilla, Colombia (UTC−5).",
};

// ─── Proyectos (casos de estudio) ───────────────────────────────
export type ProjectStatus = "live" | "in-use" | "wip" | "archived";

export type Project = {
  slug: string; // la URL será /projects/<slug>
  name: string;
  icon?: IconName; // icono del proyecto (ver src/components/Icon.tsx)
  art?: ArtName; // ilustración (ver src/components/ProjectArt.tsx)
  tone?: Tone; // color del área (ver tones)
  cover?: string; // imagen propia de portada (reemplaza la ilustración), p. ej. "/projects/<slug>/portada.png"
  gallery?: { src: string; alt: string; caption?: string; group?: string }[]; // capturas del proyecto (group = módulo)
  modules?: Record<string, string>; // resumen corto de cada módulo (group de la galería); se despliega para ver sus imágenes
  initials?: string; // iniciales a mostrar si no hay icono ni logo
  logo?: string; // ruta en /public
  status?: ProjectStatus; // si no lo sabes, quítalo y no se muestra
  // Ficha
  company: string;
  period: string;
  role: string;
  kind: string; // tipo de proyecto: "Producto en producción", "Iniciativa propia"…
  // Tarjeta y cabecera
  summary: string;
  tags: string[];
  link?: { label: string; url: string };
  note?: string; // línea pequeña en cursiva al final
  // Página de detalle (las secciones vacías no se muestran)
  metrics?: { value: string; label: string }[]; // cifras destacadas, p. ej. { value: "-70%", label: "tiempo de consulta" }
  context: string[]; // Contexto: el problema y dónde encajas tú
  flow?: string[]; // Cómo funciona: pasos numerados
  contributions: { title: string; text: string; icon?: IconName }[]; // Qué hice
  decisions?: { title: string; text: string; icon?: IconName }[]; // Decisiones de diseño: restricción → solución
  stack: { label: string; items: string; icon?: IconName }[]; // Tecnologías por categoría (separadas por coma)
  comparison?: { task: string; before: string; after: string }[]; // Resultados: tabla antes/después
  comparisonNote?: string;
  impact: string[]; // Resultados
  challenges: string[]; // Problemas resueltos
  learnings: string[]; // Aprendizajes
  nextSteps?: string[]; // Lo que sigue
};

export const projects: Project[] = [
  // ── HIMS ─────────────────────────────────────────────────────
  {
    slug: "hims-qorenova",
    name: "HIMS de Unisalud: sistema de gestión hospitalaria",
    icon: "hospital",
    art: "hims",
    tone: "verde",
    // Imágenes: guarda los archivos en public/projects/hims-qorenova/ con estos nombres.
    // Mientras falten, en desarrollo se ve un recuadro de "pendiente"; en producción no se muestran.
    gallery: [
      // Trazas de auditoría
      { group: "Trazas de auditoría", src: "/projects/hims-qorenova/auditoria-trazas.webp", alt: "Consulta de trazas de auditoría", caption: "Consulta de trazas: quién hizo cada operación y cuándo, con filtros por fecha, usuario, microservicio, operación, resultado, endpoint y palabras clave." },
      { group: "Trazas de auditoría", src: "/projects/hims-qorenova/auditoria-cambios.webp", alt: "Detalle de una traza: campos cambiados", caption: "Detalle de la traza: los campos que cambiaron, con su valor anterior y el actual." },
      { group: "Trazas de auditoría", src: "/projects/hims-qorenova/auditoria-peticion.webp", alt: "Detalle de una traza: petición enviada", caption: "La petición enviada en JSON, para copiarla o descargarla." },
      { group: "Trazas de auditoría", src: "/projects/hims-qorenova/auditoria-tecnica.webp", alt: "Detalle de una traza: información técnica", caption: "Información técnica: operación, resultado, pantalla de origen, microservicio y versión de hims-tracking." },
      // Autorizaciones
      { group: "Autorizaciones", src: "/projects/hims-qorenova/autorizaciones.webp", alt: "Consulta de autorizaciones", caption: "Consulta de autorizaciones: búsqueda por consecutivo, afiliado, diagnóstico o proveedor; filtros por grupo CUPS y fecha, y acciones sobre cada autorización." },
      // Convenios y contratos
      { group: "Convenios y contratos", src: "/projects/hims-qorenova/contrato-periodos.webp", alt: "Edición de un contrato con el proveedor manejado por periodos", caption: "Contrato con el proveedor manejado por periodos: el valor total se calcula con la suma de los periodos y se ve el porcentaje ejecutado." },
      { group: "Convenios y contratos", src: "/projects/hims-qorenova/contrato-periodos-detalle.webp", alt: "Periodos del contrato", caption: "Cada periodo tiene su valor, saldo, porcentaje ejecutado y sus propios márgenes de alerta y bloqueo." },
      { group: "Convenios y contratos", src: "/projects/hims-qorenova/tarifas.webp", alt: "Tarifas del contrato", caption: "Tarifas del contrato para servicios CUPS y medicamentos, con valor, factor, vigencia, sede y estado." },
      // Servicios CUPS
      { group: "Servicios CUPS", src: "/projects/hims-qorenova/cups-consulta.webp", alt: "Consulta de servicios CUPS por grupo", caption: "Consulta de servicios CUPS por grupo, con búsqueda en el grupo o en todos y filtro por estado." },
      { group: "Servicios CUPS", src: "/projects/hims-qorenova/cups-crear.webp", alt: "Creación de un servicio CUPS por secciones", caption: "Creación de un servicio por secciones, con el conteo de campos por completar." },
      { group: "Servicios CUPS", src: "/projects/hims-qorenova/cups-cargue-masivo.webp", alt: "Cargue masivo de servicios CUPS", caption: "Cargue masivo desde una plantilla de Excel con instructivo y listas de valores permitidos." },
      // Medicamentos
      { group: "Medicamentos", src: "/projects/hims-qorenova/medicamentos.webp", alt: "Maestro de medicamentos", caption: "Maestro de medicamentos con más de 3.000 registros, búsqueda y edición." },
      { group: "Medicamentos", src: "/projects/hims-qorenova/medicamento-crear.webp", alt: "Creación de un medicamento", caption: "Creación de un medicamento: códigos CUM, RIPS e IUM, forma farmacéutica y concentración." },
      { group: "Medicamentos", src: "/projects/hims-qorenova/medicamentos-cargue-masivo.webp", alt: "Cargue masivo de medicamentos", caption: "Cargue masivo de medicamentos desde archivo." },
      // Planes
      { group: "Planes de beneficios", src: "/projects/hims-qorenova/planes.webp", alt: "Administración de planes", caption: "Administración de planes: escalas socioeconómicas y los servicios y medicamentos que cubre cada plan." },
      // Caja y facturación
      { group: "Caja y facturación", src: "/projects/hims-qorenova/caja-cuentas.webp", alt: "Facturación de contado: cuentas por pagar", caption: "Facturación de contado: cuentas por pagar con filtros por fecha, orden y especialidad." },
      { group: "Caja y facturación", src: "/projects/hims-qorenova/caja-pago.webp", alt: "Registro del pago en caja", caption: "Registro del pago: se pueden combinar efectivo, PSE, transferencia y tarjeta." },
      { group: "Caja y facturación", src: "/projects/hims-qorenova/caja-movimientos.webp", alt: "Reporte de movimientos de caja", caption: "Reporte de movimientos de caja con ingresos netos y dinero en caja." },
      { group: "Caja y facturación", src: "/projects/hims-qorenova/caja-arqueo.webp", alt: "Reporte en PDF del arqueo de caja", caption: "Reporte en PDF: arqueo de caja y detalle de copagos y moderadoras." },
      { group: "Caja y facturación", src: "/projects/hims-qorenova/facturacion-electronica.webp", alt: "Reporte de facturación electrónica", caption: "Reporte de facturación electrónica: un .zip con los CSV de un día." },
    ],
    modules: {
      "Trazas de auditoría": "**hims-tracking** registra en todo el sistema quién hizo cada operación, cuándo, desde qué pantalla y qué cambió.",
      Autorizaciones: "Autorizaciones de servicios clínicos, con búsqueda por afiliado, diagnóstico o proveedor.",
      "Convenios y contratos": "Contratos con proveedores por periodos, con tarifas, porcentaje ejecutado y alertas de bloqueo.",
      "Servicios CUPS": "Catálogo de servicios de salud con creación por secciones y cargue masivo desde Excel.",
      Medicamentos: "Maestro de más de 3.000 medicamentos con códigos CUM, RIPS e IUM, y cargue masivo.",
      "Planes de beneficios": "Qué servicios y medicamentos cubre cada plan según la escala socioeconómica.",
      "Caja y facturación": "Uno de los módulos más sensibles por su impacto en los ingresos: pagos combinados, arqueo de caja y reportes de facturación electrónica.",
    },
    status: "live",
    company: "QORENOVA SAS",
    period: "2024 – hoy",
    role: "Desarrollador Full Stack",
    kind: "Producto en producción",
    summary:
      "Módulos del **HIMS de Unisalud**, el ERP de salud de la **Universidad Nacional de Colombia**, en producción en sus **4 sedes**. Trabajo en facturación, autorizaciones clínicas y contratos con .NET, Angular y Oracle.",
    tags: ["C# .NET", "Angular", "Oracle", "Entity Framework", "Microservicios", "RabbitMQ", "MassTransit"],
    note: "En las capturas se ocultaron los nombres e identificaciones de pacientes, los diagnósticos, los nombres de profesionales y datos técnicos internos (IP, usuarios y URLs), por confidencialidad del sector salud.",
    metrics: [
      { value: "4", label: "sedes de la Universidad Nacional usan el sistema" },
      { value: "15+", label: "microservicios .NET" },
      { value: "3", label: "módulos clave en los que desarrollo" },
    ],
    context: [
      "Un HIMS reúne en un solo sistema la operación clínica, administrativa y financiera de una institución de salud. El de Unisalud tiene **más de 15 microservicios .NET** con frontends en Angular, en AWS, y cada usuario elige su sede al entrar.",
    ],
    contributions: [
      { icon: "layers", title: "Módulos de punta a punta", text: "API REST con Entity Framework y frontend en Angular, desde los requisitos con el cliente hasta producción." },
      { icon: "network", title: "Microservicios consistentes", text: "Mensajería asíncrona con **RabbitMQ y MassTransit**." },
      { icon: "zap", title: "Rendimiento y datos", text: "Consultas SQL optimizadas en Oracle, cargas masivas y reportes en Excel y PDF." },
      { icon: "shield", title: "Soporte en producción", text: "En un sistema de este tamaño cada día llegan casos nuevos: los rastreo entre frontend, microservicios y base de datos, y corrijo los errores críticos en producción." },
    ],
    stack: [
      { icon: "server", label: "Backend", items: "C#, .NET, API REST, Entity Framework, Microservicios" },
      { icon: "code", label: "Frontend", items: "Angular, TypeScript" },
      { icon: "database", label: "Base de datos", items: "Oracle, SQL" },
      { icon: "network", label: "Mensajería", items: "RabbitMQ, MassTransit" },
      { icon: "cloud", label: "Nube", items: "AWS" },
      { icon: "sheet", label: "Reportes", items: "Excel, PDF" },
      { icon: "branch", label: "Herramientas", items: "Git" },
    ],
    impact: [],
    challenges: [],
    learnings: [],
  },

  // ── GIGA IT ──────────────────────────────────────────────────
  {
    slug: "bot-gastos-de-viaje",
    name: "Bot de gastos de viaje con IA",
    icon: "receipt",
    art: "bot",
    tone: "lila",
    // Imágenes: guarda los archivos en public/projects/bot-gastos-de-viaje/ con estos nombres.
    // Mientras falten, en desarrollo se ve un recuadro de "pendiente"; en producción no se muestran.
    gallery: [
      { src: "/projects/bot-gastos-de-viaje/chat-telegram.webp", alt: "Conversación en Telegram: foto del comprobante, datos extraídos por la IA y corrección de la fecha", caption: "Conversación real: el trabajador envía la foto, la IA extrae los datos y él confirma o corrige. Aquí corrige el año de la fecha. El recibo se desenfocó a propósito." },
      { src: "/projects/bot-gastos-de-viaje/flujo-n8n.png", alt: "Diagrama simplificado de los dos flujos del bot en n8n: la conversación en Telegram y los recordatorios diarios" },
      { src: "/projects/bot-gastos-de-viaje/relacion-excel.webp", alt: "Relación de gastos de personal generada en Excel", caption: "Relación de gastos generada en Excel con el formato de la empresa: gastos por categoría, quién pagó cada uno, totales y total de viáticos. Datos de ejemplo." },
    ],
    status: "live",
    company: "GIGA IT SAS",
    period: "May – Sep 2026",
    role: "Desarrollador Full Stack",
    kind: "Automatización con IA",
    summary:
      "Bot de **Telegram** con un **agente de IA** (Groq): el trabajador registra cada gasto de viaje con una foto y, al terminar el viaje, la relación de gastos llega sola a su jefe y a contabilidad. En producción en una empresa de **más de 200 empleados**.",
    tags: ["ASP.NET Core 8", "EF Core", "SQL Server", "n8n", "Agente de IA", "Groq", "Telegram", "Power Automate", "SharePoint"],
    metrics: [
      { value: "200+", label: "empleados de la empresa" },
      { value: "Inmediato", label: "reporte a contabilidad (antes, hasta 2 semanas)" },
      { value: "1 foto", label: "para registrar un gasto" },
      { value: "0", label: "Excel llenados a mano" },
    ],
    context: [
      "En GIGA IT mi función era automatizar procesos con n8n e IA. La relación de gastos de viaje era de los más manuales: pasaba por el trabajador y por contabilidad, con reprocesos y errores en ambos lados.",
    ],
    flow: [
      "**Power Automate** crea la autorización del viaje e invita al trabajador al bot.",
      "El trabajador envía la foto del comprobante por **Telegram**.",
      "El **agente de IA** extrae los datos y el trabajador confirma o corrige en lenguaje natural.",
      "La **API** guarda el gasto y la foto queda en SharePoint. Un flujo diario recuerda pendientes y cierra los viajes vencidos.",
      "Al cerrar, se genera el **Excel** con la plantilla oficial y se envía al jefe y a contabilidad con lo que necesitan para darlo por listo.",
    ],
    contributions: [
      { icon: "server", title: "API en ASP.NET Core 8", text: "Reglas de negocio de viajes, gastos, recordatorios y cierres, con EF Core y SQL Server." },
      { icon: "bot", title: "Agente de IA con Groq", text: "Especializado con prompts: lee el comprobante con visión, entiende correcciones en texto libre y solo responde sobre gastos." },
      { icon: "workflow", title: "Flujos en n8n", text: "La conversación del bot y el flujo diario de recordatorios y cierre." },
      { icon: "doc", title: "Documentación", text: "Requisitos con el estándar IEEE 830 y arquitectura de la solución." },
    ],
    decisions: [
      { icon: "chat", title: "Telegram como canal", text: "Se registra desde el celular, en el momento, sin instalar nada nuevo." },
      { icon: "workflow", title: "n8n para el chat, la API para las reglas", text: "El flujo se ajusta sin tocar código y las reglas viven en un solo lugar." },
      { icon: "cpu", title: "Proveedor de IA aislado", text: "Cambiar de modelo solo toca un servicio de la API." },
    ],
    stack: [
      { icon: "server", label: "Backend", items: "C#, ASP.NET Core 8, EF Core, API REST" },
      { icon: "database", label: "Base de datos", items: "SQL Server" },
      { icon: "workflow", label: "Automatización", items: "n8n" },
      { icon: "sparkles", label: "Inteligencia Artificial", items: "Agente de IA, Groq, Modelo con visión, Prompts especializados" },
      { icon: "chat", label: "Canal", items: "Telegram Bot API" },
      { icon: "building", label: "Microsoft 365", items: "Power Automate, SharePoint" },
      { icon: "cloud", label: "Infraestructura", items: "Cloudflare Tunnel" },
    ],
    comparison: [
      { task: "Registrar un gasto", before: "Fotos sueltas y guardar el papel", after: "Enviar la foto y confirmar" },
      { task: "Llenar el Excel", before: "El trabajador, a mano", after: "Se genera solo" },
      { task: "Leer las facturas", before: "Contabilidad, una por una", after: "Agente de IA" },
      { task: "Reportar a contabilidad", before: "Por correo, hasta 2 semanas", after: "Inmediato al cerrar el viaje" },
      { task: "Cierre del viaje", before: "Manual", after: "Automático" },
    ],
    impact: [],
    challenges: [
      "**Estado de la conversación:** cada viaje admite un solo gasto sin confirmar; así el flujo sabe si el siguiente mensaje confirma o corrige.",
      "**Referencias circulares en EF Core** rompían la confirmación: lo resolví con AsNoTracking y protección contra ciclos al serializar.",
      "**Comandos y correcciones en el mismo chat:** los mensajes con «/» van por otro camino del flujo.",
    ],
    learnings: [
      "**La IA acelera, pero se equivoca:** puede leer mal un dato, como el año de una fecha. El paso de confirmar o corregir es lo que hace confiables los datos.",
      "**Un buen prompt especializa al modelo:** lo convierte en un asistente que solo responde sobre gastos y entrega los datos en el formato que la API espera.",
      "**Un chat no es una pantalla:** el usuario escribe como habla, y el bot tiene que entender correcciones, comandos y mensajes fuera de tema.",
      "**n8n es rápido para armar flujos,** pero las reglas de negocio están mejor en código, donde se pueden probar.",
      "**Automatizar empieza por entender el proceso** con quienes lo viven: el trabajador y contabilidad tenían problemas distintos.",
      "**La gente adopta más fácil lo que ya usa:** Telegram y Microsoft 365 en lugar de una aplicación nueva.",
    ],
  },

  // ── Iniciativa propia ────────────────────────────────────────
  {
    slug: "despliegues-automaticos",
    name: "Herramienta de despliegues con Discord",
    icon: "rocket",
    art: "deploy",
    tone: "morado",
    // Imágenes: guarda los archivos en public/projects/despliegues-automaticos/ con estos nombres.
    // Mientras falten, en desarrollo se ve un recuadro de "pendiente"; en producción no se muestran.
    gallery: [
      { src: "/projects/despliegues-automaticos/discord-desplegar.png", alt: "Ilustración de los comandos del bot de Discord y la respuesta a /desplegar" },
      { src: "/projects/despliegues-automaticos/flujo-n8n.png", alt: "Diagrama del flujo de n8n que recibe cada comando de Discord y lo ejecuta" },
      { src: "/projects/despliegues-automaticos/reversion.webp", alt: "Comando /revertir en Discord: confirmación, progreso y resultado", caption: "Prueba real de /revertir: reinstala el paquete guardado, sin compilar. Nombres internos de AWS ocultos." },
    ],
    status: "in-use",
    company: "QORENOVA SAS",
    period: "Dic 2026",
    role: "Autor y mantenedor",
    kind: "Iniciativa propia",
    summary:
      "Por iniciativa propia, construí la herramienta con la que el equipo del HIMS despliega backs y fronts en AWS **con un comando desde Discord**, con respaldo, verificación y reversión.",
    tags: ["PowerShell", "n8n", "Discord", "AWS SSM", "S3", "CloudFront", "IIS", ".NET", "Angular", "Python"],
    metrics: [
      { value: "~1 min", label: "desplegar un back (antes 10–20)" },
      { value: "~2 min", label: "desplegar un front (antes 5–7)" },
      { value: "17", label: "microservicios .NET cubiertos" },
      { value: "$0", label: "costo en herramientas" },
    ],
    context: [
      "Cada despliegue era manual: compilar en el PC, subir por FileZilla, entrar a AWS, detener IIS, respaldar, pegar y reiniciar. Dependía de cada persona, con riesgo de errores y sin registro de quién desplegó qué.",
    ],
    flow: [
      "El desarrollador escribe **/desplegar** en el canal del ambiente; **n8n** valida permisos, rama y ambiente, y pide confirmar el commit.",
      "El motor en **PowerShell** descarga ese commit, compila y quita la configuración del servidor.",
      "**Backs:** por un túnel de AWS Systems Manager, un receptor respalda, instala en IIS y verifica; si falla, restaura. **Fronts:** sube a S3 e invalida CloudFront.",
      "Registra quién, qué y cuándo, y guarda el paquete para **/revertir**.",
    ],
    contributions: [
      { icon: "terminal", title: "Bot de Discord con 6 comandos", text: "/desplegar, /revertir, /estado, /ambiente, /renovar y /ayuda." },
      { icon: "cpu", title: "Motor en PowerShell", text: "Varios despliegues en paralelo, con bloqueo por servicio." },
      { icon: "cloud", title: "Receptor en AWS", text: "Instala en IIS sin permisos de administrador y restaura si el servicio no arranca." },
      { icon: "shield", title: "Seguridad", text: "Secretos solo en variables de entorno y Producción solo desde master, por el líder técnico." },
      { icon: "eye", title: "Vigilante e historial", text: "Avisa si vence la sesión de AWS o el receptor no responde, y registra cada despliegue." },
      { icon: "book", title: "Documentación", text: "Guía del equipo, arquitectura, manual técnico y hoja de ruta." },
    ],
    decisions: [
      { icon: "network", title: "Túnel de AWS Systems Manager", text: "No se podían abrir puertos hacia los servidores; el túnel usa el permiso que ya existía." },
      { icon: "server", title: "Receptor sin ser administrador", text: "Escucha en una dirección que Windows reserva para cualquier usuario y apaga la app con app_offline.htm." },
      { icon: "workflow", title: "Discord y n8n", text: "El equipo ya trabajaba en Discord, y en n8n otra persona puede ver y ajustar el flujo." },
    ],
    stack: [
      { icon: "terminal", label: "Scripts", items: "PowerShell, Python" },
      { icon: "workflow", label: "Orquestación", items: "n8n" },
      { icon: "chat", label: "Interfaz", items: "Discord, Slash commands, Webhooks" },
      { icon: "branch", label: "Compilación", items: "Git, dotnet publish, Node.js, Angular CLI" },
      { icon: "cloud", label: "Nube", items: "AWS Systems Manager, EC2, IIS, S3, CloudFront" },
      { icon: "server", label: "Servidor", items: "Windows Server, Tareas programadas" },
    ],
    comparison: [
      { task: "Desplegar un back", before: "10 a 20 min", after: "~1 min" },
      { task: "Desplegar un front", before: "5 a 7 min", after: "~2 min" },
      { task: "Volver a la versión anterior", before: "Repetir el proceso manual", after: "Un comando, 14 s en un front" },
      { task: "Varios despliegues", before: "Uno a la vez", after: "En paralelo" },
    ],
    comparisonNote: "Tiempos con la herramienta medidos en Pruebas; los manuales son estimados del equipo.",
    impact: [],
    challenges: [
      "**Discord exige responder en 3 segundos:** el puente contesta de inmediato y luego edita el mensaje con el resultado.",
      "**Dos backs a la vez chocaban en el mismo puerto del túnel:** cada despliegue busca su propio puerto libre.",
    ],
    learnings: [], // PENDIENTE
  },
];

// ─── CV ─────────────────────────────────────────────────────────
export const cv = {
  headline: "Desarrollador Full Stack · .NET, Angular e IA",
  summary:
    "Desarrollador full stack (.NET y Angular) con casi 3 años de experiencia, la mayor parte en el **HIMS de Unisalud** (Universidad Nacional de Colombia), en producción en 4 sedes. Integro **Inteligencia Artificial** y automatizaciones con **n8n** en procesos reales: construí un bot de gastos que hoy usan más de 200 empleados y una herramienta que bajó los despliegues del equipo de 10–20 min a ~1 min.",
  // Cifras del perfil (4 tarjetas). Solo datos comprobables.
  metrics: [
    { value: "+200", label: "empleados usan en producción el bot de gastos que construí" },
    { value: "~1 min", label: "por despliegue de un back con mi herramienta; antes, 10–20 min" },
    { value: "15+", label: "microservicios en el HIMS de Unisalud" },
    { value: "4 sedes", label: "de la Universidad Nacional usan el HIMS en el que desarrollo" },
  ],
  // Versión para RRHH: mismo CV, sin tecnicismos. Se activa con el botón "CV RRHH".
  hr: {
    metrics: [
      { value: "+200", label: "empleados usan hoy el asistente de gastos que construí" },
      { value: "~1 min", label: "para publicar un cambio con la herramienta que creé; antes, 10–20 min" },
      { value: "15+", label: "servicios conectados en el sistema de salud en el que trabajo" },
      { value: "4 sedes", label: "de la Universidad Nacional de Colombia usan el sistema que desarrollo" },
    ],
    summary:
      "Desarrollador de software con casi 3 años de experiencia, la mayor parte construyendo el sistema con el que **Unisalud**, la unidad de salud de la Universidad Nacional de Colombia, gestiona su facturación, sus autorizaciones y sus contratos en 4 sedes. También creo automatizaciones con **Inteligencia Artificial** que ahorran tiempo a los equipos: un asistente para reportar gastos de viaje que hoy usan **más de 200 empleados** y una herramienta que redujo de 10–20 minutos a 1 minuto la publicación de cambios.",
    skills: [
      { label: "Desarrollo de software", items: "Aplicaciones web completas, de la base de datos a la pantalla (C# .NET y Angular)" },
      { label: "Inteligencia Artificial", items: "Asistentes y automatizaciones con IA aplicados a procesos de negocio" },
      { label: "Automatización", items: "Flujos que conectan las herramientas de la empresa (n8n, Power Automate, Telegram, Discord)" },
      { label: "Nube", items: "Publicación y operación de sistemas en AWS" },
      { label: "Forma de trabajo", items: "Metodologías ágiles (Scrum y Kanban), trato directo con el cliente y documentación" },
    ],
  },
  skills: [
    { label: "Inteligencia Artificial", items: "OpenAI, Claude, Groq, agentes de IA, MCP, RAG, prompts desde código" },
    { label: "Backend", items: "C# .NET, EF Core, APIs REST, monolitos y microservicios, RabbitMQ / MassTransit" },
    { label: "Frontend", items: "Angular, TypeScript, JavaScript, HTML, CSS" },
    { label: "Automatización", items: "n8n, hiperautomatización, webhooks, bots de Telegram y Discord, Power Automate" },
    { label: "DevOps y nube", items: "AWS (Systems Manager, S3, CloudFront), IIS, PowerShell, despliegue automático" },
    { label: "Bases de datos", items: "SQL, SQL Server, Oracle" },
    { label: "Prácticas", items: "Git, Scrum, Kanban, documentación IEEE 830" },
  ],
  experience: [
    {
      role: "Desarrollador FullStack",
      company: "QORENOVA SAS",
      type: "Cali, Colombia",
      period: "Feb 2024 – May 2026 · Sep 2026 – actualidad",
      context:
        "HIMS de Unisalud (Universidad Nacional de Colombia), en producción en sus 4 sedes. Pausé para trabajar en GIGA IT y regresé por contrato de prestación de servicios.",
      bullets: [
        "Desarrollo API y microservicios del **HIMS de Unisalud** (Universidad Nacional de Colombia) con C# .NET, Angular y Oracle, en los módulos de facturación, autorizaciones clínicas y contratos.",
        "Construyo módulos **de punta a punta** con API REST y Entity Framework, desde los requerimientos con el cliente hasta producción.",
        "Conecto microservicios con **RabbitMQ y MassTransit** para mantener los datos consistentes.",
        "Escribo y optimizo consultas SQL, corrijo errores críticos en producción y desarrollo cargas masivas y reportes en Excel y PDF.",
        "Por iniciativa propia, construí la **herramienta de despliegues del equipo**: un comando en Discord compila, respalda, instala en AWS y verifica. Desplegar un back pasó de **10–20 min a ~1 min**, con **/revertir** para volver a la versión anterior en segundos e historial de cada despliegue.",
      ],
      tags: ["C#", ".NET", "API", "SQL", "Oracle", "Angular", "Entity Framework", "Microservicios", "RabbitMQ", "Git"],
      hrBullets: [
        "Desarrollo los módulos de **facturación, autorizaciones clínicas y contratos** del sistema de gestión de Unisalud, la unidad de salud de la Universidad Nacional de Colombia, en uso en sus 4 sedes.",
        "Llevo cada módulo de principio a fin: reúno los requisitos con el cliente, lo construyo y lo pongo en funcionamiento.",
        "Atiendo y corrijo fallas críticas, y creo cargues masivos de información y reportes en Excel y PDF.",
        "Por iniciativa propia, automaticé la publicación de cambios del equipo: pasó de **10–20 minutos a cerca de 1 minuto**, con historial y opción de volver atrás.",
      ],
    },
    {
      role: "Desarrollador FullStack",
      company: "GIGA IT SAS",
      type: "Colombia",
      period: "May 2026 – Sep 2026",
      context: "",
      bullets: [
        "Identifiqué procesos para automatizar y los convertí en soluciones con **n8n e IA**, reduciendo costos y riesgos para los empleados.",
        "Construí y entregué un **bot de Telegram para la relación de gastos de viaje**, hoy **en producción para una empresa de más de 200 empleados**: un **agente de IA** con Groq, especializado con prompts, lee los comprobantes y entiende al trabajador en lenguaje natural; maneja varias monedas y genera el Excel con la plantilla oficial, que llega solo al jefe y a contabilidad al terminar el viaje: el reporte pasó de **hasta 2 semanas a inmediato**. API en ASP.NET Core 8 y SQL Server.",
        "Orquesté el bot y un flujo diario de recordatorios y cierre automático de viajes en n8n, integrado con Power Automate y SharePoint.",
        "Documenté requisitos (IEEE 830) y la arquitectura de las soluciones.",
      ],
      tags: ["C#", "ASP.NET Core", "SQL Server", "n8n", "Groq", "Telegram", "Power Automate", "SharePoint"],
      hrBullets: [
        "Identifiqué tareas manuales y las automaticé con **Inteligencia Artificial** para reducir costos y errores.",
        "Creé un asistente con **Inteligencia Artificial** en Telegram para reportar gastos de viaje: el empleado envía la foto del recibo o escribe con sus propias palabras, y el sistema registra el gasto. Al terminar el viaje, el reporte llega solo al jefe y a contabilidad: lo que antes tomaba **hasta 2 semanas** ahora es inmediato. Hoy lo usan **más de 200 empleados**.",
        "Añadí recordatorios automáticos y el cierre de viajes, conectados con las herramientas de Microsoft 365 de la empresa.",
        "Documenté los requisitos y el funcionamiento de las soluciones.",
      ],
    },
    {
      role: "Desarrollador Frontend",
      company: "Horizonte SAS",
      type: "Prácticas profesionales · Barranquilla",
      period: "May 2023 – Nov 2023",
      context: "",
      bullets: ["Desarrollé interfaces en Angular con consumo de APIs REST para un software contable."],
      tags: ["Angular", "TypeScript", "API REST"],
      hrBullets: ["Desarrollé pantallas de un software contable."],
    },
  ],
  highlights: [
    { name: "HIMS de Unisalud", meta: "QORENOVA · Universidad Nacional · 2024 – hoy", text: "módulos de facturación, autorizaciones clínicas y contratos, en producción en 4 sedes, con .NET, Oracle y RabbitMQ." },
    { name: "Bot de gastos de viaje", meta: "GIGA IT · 2026", text: "en producción para 200+ empleados; el reporte a contabilidad pasó de hasta 2 semanas a inmediato. Telegram, agente de IA con Groq y n8n." },
    { name: "Herramienta de despliegues", meta: "QORENOVA · Dic 2026", text: "iniciativa propia con Discord, n8n y AWS: de 10–20 min a ~1 min por despliegue." },
  ],
  education: [
    {
      title: "Ingeniero de Sistemas · Graduado",
      place: "Corporación Universitaria Latinoamericana · Barranquilla · Feb 2024",
    },
  ],
  languages: [
    { name: "Español", level: "nativo" },
    { name: "Inglés", level: "lectura técnica (documentación)" },
  ],
};
