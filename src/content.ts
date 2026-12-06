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
    status: "live",
    company: "QORENOVA SAS",
    period: "2024 – hoy",
    role: "Desarrollador Full Stack",
    kind: "Producto en producción",
    summary:
      "Desarrollo de módulos del **HIMS de Unisalud**, la Unidad de Servicios de Salud de la **Universidad Nacional de Colombia**: el ERP con el que gestiona su operación clínica, administrativa y financiera en sus **4 sedes** (Bogotá, Medellín, Manizales y Palmira). Trabajo en facturación, autorizaciones clínicas y contratos, sobre microservicios en .NET, Angular y Oracle.",
    tags: ["C# .NET", "Angular", "Oracle", "Entity Framework", "Microservicios", "RabbitMQ", "MassTransit"],
    note: "En las capturas se ocultaron los nombres e identificaciones de pacientes, los diagnósticos, los nombres de profesionales y datos técnicos internos (IP, usuarios y URLs), por confidencialidad del sector salud.",
    metrics: [
      { value: "4", label: "sedes de la Universidad Nacional usan el sistema" },
      { value: "15+", label: "microservicios .NET" },
      { value: "3", label: "módulos clave en los que desarrollo" },
      { value: "~1 min", label: "por despliegue con la herramienta que construí" },
    ],
    context: [
      "Un **HIMS** (Hospital Information Management System) es el ERP de una institución de salud: reúne en un mismo sistema la operación clínica, la administrativa y la financiera.",
      "Está en producción en **Unisalud**, la Unidad de Servicios de Salud de la **Universidad Nacional de Colombia**, y funciona en sus **4 sedes**: Bogotá, Medellín, Manizales y Palmira. Cada usuario elige la sede en la que trabaja al entrar al sistema.",
      "El sistema está dividido en **más de 15 microservicios .NET** —agenda médica, historia clínica, laboratorio, imagenología, facturación, contratos, entre otros— con frontends en Angular y desplegado en AWS.",
      "En QORENOVA formo parte del equipo que lo desarrolla desde febrero de 2024. He trabajado en varios de sus módulos principales y en la mejora de procesos internos de la empresa.",
    ],
    // PENDIENTE: añade los demás módulos en los que trabajaste y, en cada uno,
    // qué construiste o mejoraste exactamente.
    contributions: [
      {
        icon: "receipt", title: "Facturación",
        text: "Desarrollo y mantenimiento del módulo de facturación de servicios de salud, uno de los más sensibles del sistema por su impacto directo en los ingresos de la institución.",
      },
      { icon: "clipboard", title: "Autorizaciones clínicas", text: "Funcionalidades para gestionar las autorizaciones de servicios clínicos." },
      { icon: "contract", title: "Contratos", text: "Gestión de contratos y de las reglas de negocio asociadas." },
      {
        icon: "history", title: "Trazas de auditoría",
        text: "Trazabilidad de todo el sistema (**hims-tracking**): registra quién hizo cada operación, cuándo, desde qué pantalla y microservicio, qué campos cambiaron y la petición y respuesta, con una consulta para revisarlo.",
      },
      {
        icon: "layers", title: "Módulos de punta a punta",
        text: "Desde el levantamiento de requerimientos con el cliente hasta producción: API REST con Entity Framework y frontend en Angular.",
      },
      {
        icon: "network", title: "Consistencia entre microservicios",
        text: "Comunicación asíncrona con **RabbitMQ y MassTransit** para mantener los datos consistentes entre servicios.",
      },
      {
        icon: "zap", title: "Rendimiento y estabilidad",
        text: "Escritura y optimización de consultas SQL en Oracle y corrección de errores críticos en producción.",
      },
      { icon: "sheet", title: "Cargas masivas y reportes", text: "Procesos de carga masiva de datos y generación de reportes en Excel y PDF." },
      {
        icon: "rocket", title: "Mejora de procesos del equipo",
        text: "Por iniciativa propia construí la herramienta de despliegues del equipo: un back pasó de 10–20 min a ~1 min. [Ver el caso →](/projects/despliegues-automaticos)",
      },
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
    // PENDIENTE: resultados concretos, idealmente con cifra.
    // Fórmula: "Logré [resultado] medido por [cifra] haciendo [qué hiciste]".
    impact: [],
    challenges: ["Mantener los datos consistentes entre microservicios que se comunican de forma asíncrona."],
    learnings: [], // PENDIENTE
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
      "Bot de **Telegram** con el que los trabajadores de una empresa de **más de 200 empleados** registran los gastos de sus viajes enviando la foto de cada comprobante. Un **agente de IA** con Groq lee el comprobante, entiende al trabajador en lenguaje natural y el sistema genera la relación de gastos en Excel con la plantilla oficial. Al terminar el viaje, la relación llega sola al jefe del trabajador y a contabilidad: el reporte pasó de **hasta 2 semanas a inmediato**. Entregado y en producción.",
    tags: ["ASP.NET Core 8", "EF Core", "SQL Server", "n8n", "Agente de IA", "Groq", "Telegram", "Power Automate", "SharePoint"],
    metrics: [
      { value: "200+", label: "empleados de la empresa" },
      { value: "Inmediato", label: "reporte a contabilidad (antes, hasta 2 semanas)" },
      { value: "1 foto", label: "para registrar un gasto" },
      { value: "0", label: "Excel llenados a mano" },
    ],
    context: [
      "En GIGA IT mi función era identificar procesos que se podían automatizar y convertirlos en soluciones con n8n e Inteligencia Artificial.",
      "Uno de ellos era la relación de gastos de viaje. El trabajador tomaba fotos sueltas de las facturas, guardaba los papeles por si acaso, llenaba a mano el Excel de gastos y lo enviaba por correo; tenía **hasta 2 semanas** para reportar. Después, contabilidad leía cada factura electrónica a mano. Era un reproceso lento, con esperas y con errores tanto del trabajador como de contabilidad.",
      "Diseñé y construí la solución completa —API, flujos, integración con Microsoft 365 y documentación—, la entregué y hoy está **en producción** para una empresa de más de 200 empleados.",
    ],
    flow: [
      "**Power Automate** crea la autorización de viaje en SharePoint y le envía al trabajador la invitación al bot.",
      "El viaje se abre solo cuando la fecha actual cae dentro del rango de la autorización.",
      "El trabajador manda la foto del comprobante por **Telegram**.",
      "La **IA con visión** extrae los datos y el bot muestra un resumen —total, cliente al que se factura y dudas— para confirmarlo o corregirlo escribiendo en texto libre.",
      "La API en **ASP.NET Core 8** guarda el gasto en SQL Server y la foto queda en SharePoint.",
      "Un flujo diario de n8n recuerda a quien no ha registrado gastos o los tiene sin confirmar, y cierra los viajes cuando pasa la fecha de regreso más los días de gracia.",
      "Al terminar el viaje se genera la relación de gastos en **Excel** con la plantilla oficial y se envía sola al **jefe del trabajador y a contabilidad**, en un correo que explica lo que necesitan para dar el viaje por listo.",
    ],
    contributions: [
      {
        icon: "server", title: "API en ASP.NET Core 8",
        text: "Backend con EF Core y SQL Server que concentra las reglas de negocio de viajes, gastos, recordatorios y cierres.",
      },
      {
        icon: "chat", title: "Bot conversacional en n8n",
        text: "Flujo del bot de Telegram: recibe la foto, la manda a leer, muestra el resumen y entiende confirmaciones, correcciones en texto libre y comandos.",
      },
      {
        icon: "calendar-clock", title: "Recordatorios y cierre automático",
        text: "Flujo diario que avisa a quien no ha registrado gastos o los tiene sin confirmar, y cierra los viajes vencidos.",
      },
      {
        icon: "bot", title: "Agente de IA con Groq",
        text: "Agente especializado con prompts: lee el comprobante con visión, entiende al trabajador en lenguaje natural, convierte sus correcciones en datos y responde solo sobre la relación de gastos.",
      },
      {
        icon: "puzzle", title: "Integración con Microsoft 365",
        text: "Power Automate y SharePoint para las autorizaciones de viaje, la invitación al bot y el archivo de los comprobantes.",
      },
      {
        icon: "sheet", title: "Reporte y envío automático",
        text: "Relación de gastos con la plantilla oficial, lista al terminar el viaje y enviada sola al jefe y a contabilidad, con un correo que explica lo que necesitan para dar el viaje por listo.",
      },
      {
        icon: "shield", title: "Reglas de negocio en el código",
        text: "Una autorización produce como máximo un viaje; sin comprobante, el motivo es obligatorio; los viajes se abren y se cierran solos según sus fechas.",
      },
      {
        icon: "doc", title: "Requisitos y arquitectura",
        text: "Documentación de requisitos con el estándar IEEE 830 y de la arquitectura de la solución.",
      },
    ],
    decisions: [
      {
        icon: "chat", title: "Telegram como canal",
        text: "El trabajador registra el gasto desde el celular, en el momento y sin instalar ni aprender una aplicación nueva.",
      },
      {
        icon: "workflow", title: "n8n para la conversación, la API para las reglas",
        text: "El flujo del chat se ve y se ajusta en n8n; las reglas de negocio viven en un solo lugar, la API, y se pueden probar por separado.",
      },
      {
        icon: "cpu", title: "Proveedor de IA aislado",
        text: "La lectura del comprobante vive en un único servicio de la API. Cambiar de modelo de IA solo toca esa pieza.",
      },
      {
        icon: "building", title: "Microsoft 365 para lo administrativo",
        text: "Las autorizaciones de viaje y el archivo de comprobantes viven en Power Automate y SharePoint.",
      },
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
      { task: "Registrar un gasto", before: "Fotos sueltas y guardar el papel por si acaso", after: "Enviar la foto y confirmar" },
      { task: "Llenar el Excel de gastos", before: "El trabajador, a mano", after: "Se genera solo con la plantilla oficial" },
      { task: "Leer las facturas", before: "Contabilidad, a mano, una por una", after: "IA con visión, confirmada por el trabajador" },
      { task: "Reportar a contabilidad", before: "Por correo, hasta 2 semanas", after: "Inmediato al terminar el viaje" },
      { task: "Seguimiento de pendientes", before: "Recordar a cada persona", after: "Recordatorio diario automático" },
      { task: "Cierre del viaje", before: "Manual", after: "Automático, con envío al jefe y a contabilidad" },
    ],
    impact: [
      "**En producción** y en uso por una empresa de más de 200 empleados.",
      "**De hasta 2 semanas a inmediato:** la relación de gastos queda lista al terminar el viaje y llega sola al jefe del trabajador y a contabilidad.",
      "El trabajador ya no llena el Excel a mano ni guarda las facturas por si acaso: envía la foto y confirma, y el comprobante queda archivado en SharePoint.",
      "Contabilidad ya no lee cada factura a mano: menos reprocesos, menos errores de digitación y ningún viaje queda abierto u olvidado.",
    ],
    challenges: [
      "**Estado de la conversación en un chat:** cada viaje admite un solo gasto sin confirmar a la vez. Ese gasto pendiente es el estado de la conversación, y así el flujo sabe si el siguiente mensaje es una confirmación o una corrección.",
      "**Un error de referencias circulares en EF Core** rompía el flujo de confirmar y corregir. Lo resolví con consultas sin seguimiento (AsNoTracking) y una protección global contra ciclos en la serialización.",
      "**Comandos y correcciones en el mismo chat:** separé en el flujo los mensajes que empiezan con «/» para que los comandos funcionen aunque haya un gasto pendiente.",
    ],
    // BORRADOR: revísalos y cámbialos por tus palabras
    learnings: [
      "En un chat, guardar el estado en los datos —el gasto pendiente— es más simple y confiable que intentar recordarlo en el flujo.",
      "Separar la conversación (n8n) de las reglas de negocio (API) hace que cada parte se pueda cambiar sin romper la otra.",
      "La IA acelera la lectura, pero el paso de confirmar o corregir es lo que hace confiables los datos.",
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
      { src: "/projects/despliegues-automaticos/reversion.webp", alt: "Comando /revertir en Discord: confirmación, progreso y resultado", caption: "Prueba real de /revertir en Pruebas: pide confirmar, reinstala el paquete guardado sin compilar y en 14 s el front vuelve a su versión anterior. Se ocultaron nombres internos de AWS." },
    ],
    status: "in-use",
    company: "QORENOVA SAS",
    period: "Dic 2026",
    role: "Autor y mantenedor",
    kind: "Iniciativa propia",
    summary:
      "Por iniciativa propia, construí la herramienta del equipo HIMS para desplegar backs, apps y fronts **con un comando desde Discord**. Desplegar un back pasó de **10–20 minutos a ~1 minuto**, con respaldo y verificación automáticos, y **/revertir** devuelve un servicio a su versión anterior en segundos, sin compilar.",
    tags: ["PowerShell", "n8n", "Discord", "AWS SSM", "S3", "CloudFront", "IIS", ".NET", "Angular", "Python"],
    metrics: [
      { value: "~1 min", label: "desplegar un back (antes 10–20)" },
      { value: "~2 min", label: "desplegar un front (antes 5–7)" },
      { value: "17", label: "microservicios .NET cubiertos" },
      { value: "$0", label: "costo en herramientas" },
    ],
    context: [
      "Cada despliegue del HIMS se hacía a mano: compilar en el PC, subir los archivos por FileZilla, entrar a AWS, abrir la instancia por Fleet Manager, detener el sitio en IIS, sacar el respaldo a mano, pegar los archivos y volver a iniciar. Dependía del computador, la conexión y la atención de cada persona.",
      "Las consecuencias: tiempo perdido, desgaste, riesgo de errores —olvidar el respaldo o reemplazar la configuración del servidor— y ningún registro de quién desplegó qué ni cuándo.",
      "Noté que era un patrón repetitivo, propuse automatizarlo y lo construí. Además lo documenté para el equipo: presentación, guía de uso, arquitectura y manual técnico, y una propuesta con hoja de ruta.",
    ],
    flow: [
      "El desarrollador sube sus cambios al Git del equipo y escribe **/desplegar** en el canal de Discord del ambiente.",
      "Un puente responde a Discord en menos de 3 segundos y pasa el pedido a **n8n**.",
      "El motor valida permisos, rama, ambiente, congelamiento, horario y sesión de AWS, y muestra el commit exacto con los botones Confirmar y Cancelar.",
      "Al confirmar, descarga ese commit, compila (dotnet publish o Angular) y quita del paquete la configuración del servidor.",
      "**Backs:** abre un túnel privado de AWS Systems Manager y el receptor respalda, instala en IIS, verifica el puerto y restaura solo si algo falla. **Fronts:** sube a S3 e invalida CloudFront.",
      "Guarda el paquete para **/revertir**, registra quién, qué servicio, qué commit y el resultado, y lo publica en el canal mencionando al responsable del servicio.",
    ],
    contributions: [
      { icon: "terminal", title: "Bot de Discord con 6 comandos", text: "/desplegar, /revertir, /estado, /ambiente (ver, congelar, descongelar), /renovar y /ayuda." },
      {
        icon: "cpu", title: "Motor en PowerShell",
        text: "Valida, descarga, compila, respalda, envía, registra y revierte. Permite varios despliegues en paralelo con bloqueos por servicio.",
      },
      { icon: "workflow", title: "Orquestación con n8n", text: "Flujo generado desde un script de Python para mantener en un solo lugar los textos y las rutas." },
      {
        icon: "cloud", title: "Receptor en AWS",
        text: "Instala los backs en IIS sin permisos de administrador, verifica que el servicio arranque y restaura la versión anterior si falla.",
      },
      {
        icon: "shield", title: "Seguridad por diseño",
        text: "Secretos solo en variables de entorno; nunca se despliegan appsettings ni web.config; Producción solo desde la rama master, por el líder técnico y desde su canal.",
      },
      {
        icon: "eye", title: "Vigilante y trazabilidad",
        text: "Cada 30 minutos avisa si vence la sesión de AWS o el receptor no responde. Cada despliegue queda en un historial.",
      },
      {
        icon: "branch", title: "Estándar de ramas",
        text: "master → Producción, test → Pruebas, develop → AFQ, para todo el equipo.",
      },
      {
        icon: "book", title: "Documentación de entrega",
        text: "Presentación, guía del equipo, arquitectura y manual técnico, propuesta con hoja de ruta y guía de construcción.",
      },
    ],
    decisions: [
      {
        icon: "network", title: "Túnel de AWS Systems Manager",
        text: "No había puertos abiertos hacia los servidores de AWS ni se podían abrir. El túnel usa el mismo permiso que ya teníamos: AWS conecta ambos lados desde adentro.",
      },
      {
        icon: "server", title: "Receptor sin ser administrador",
        text: "En el servidor no podíamos crear sitios ni detener Application Pools. El receptor escucha en una dirección que Windows reserva para cualquier usuario, y apaga la app con app_offline.htm.",
      },
      {
        icon: "chat", title: "Discord como ventanilla",
        text: "Un portal propio necesitaba dirección pública y HTTPS. El equipo ya trabajaba en Discord y el bot se conecta saliendo del servidor.",
      },
      {
        icon: "workflow", title: "n8n como orquestador",
        text: "Un bot hecho solo en código lo mantiene solo quien lo escribió. En n8n otra persona puede ver y ajustar el flujo; la lógica pesada sigue en un solo motor.",
      },
      {
        icon: "database", title: "Configuración en datos, no en código",
        text: "Servicios, ambientes, usuarios y canales viven en un archivo de configuración. Otro cliente o sistema sería otra «instalación», sin tocar código.",
      },
      { icon: "wallet", title: "Costo cero", text: "Servidor existente, herramientas gratuitas y servicios de AWS que ya se usaban." },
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
      { task: "Desplegar un back", before: "10 a 20 min", after: "~1 min (90–95 % menos)" },
      { task: "Desplegar un front", before: "5 a 7 min", after: "~2 min (60–70 % menos)" },
      { task: "Atención del desarrollador", before: "Todo el despliegue", after: "Un comando y confirmar" },
      { task: "Volver a la versión anterior", before: "Repetir el proceso manual", after: "Un comando, sin compilar (14 s en un front)" },
      { task: "Varios despliegues", before: "Uno a la vez, por persona", after: "Varios servicios en paralelo" },
    ],
    comparisonNote:
      "Tiempos con la herramienta medidos en el ambiente de Pruebas. Los del proceso manual son estimados del equipo.",
    impact: [
      "Cada despliegue queda registrado: quién, qué servicio, qué commit, cuándo y con qué resultado.",
      "Menos riesgo: respaldo automático antes de instalar y restauración si el servicio no arranca.",
      "**Reversión probada:** con /revertir, un front volvió a su versión anterior en **14 segundos**, reinstalando el paquete guardado en ese despliegue, sin compilar.",
    ],
    challenges: [
      "**n8n en Windows no recibía la salida de PowerShell:** el motor escribe la respuesta en un archivo y n8n la lee.",
      "**Discord exige responder en 3 segundos:** el puente contesta «pensando…» de inmediato y luego edita el mensaje; pasados 15 minutos publica el resultado por el webhook del canal.",
      "**Dos backs a la vez chocaban en el mismo puerto del túnel:** cada despliegue busca su propio puerto libre.",
      "**Un front tardaba ~10 minutos:** con una huella de las dependencias, npm install solo corre si cambiaron.",
      "**El rol de AWS no podía borrar en S3:** se sube encima, y los nombres con huella de Angular evitan choques.",
    ],
    learnings: [], // PENDIENTE
    nextSteps: [
      "Activar Producción y el ambiente AFQ.",
      "**Para QA (aprobado):** aviso de «revisar» cuando una tarjeta de Jira pasa a QA, resumen diario, aprobar o devolver y rol de QA.",
      "**Portal web del equipo** en Angular y .NET con el mismo motor: panel de salud, versión por ambiente, historial, administración, tablero de QA y estadísticas.",
    ],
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
