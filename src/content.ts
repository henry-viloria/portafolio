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
  portrait: "/portrait.webp",
  // Color de acento en formato "R G B". Ejemplos:
  //   azul "96 165 250" · violeta "167 139 250" · ámbar "251 191 36" · rosa "244 114 182"
  accentRgb: "96 165 250",
  location: "Barranquilla, Colombia (UTC−5)",
  availability: ["Remoto o presencial en Barranquilla", "Abierto a propuestas", "Disponibilidad inmediata"],
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/henry-viloria" },
    { label: "GitHub", url: "https://github.com/henry-viloria" },
  ],
};

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Proyectos", href: "/projects" },
  { label: "CV", href: "/cv" },
];

// ─── Portada ────────────────────────────────────────────────────
export const hero = {
  promptUser: "henry@portafolio",
  initialCommand: "whoami",
  title: [
    { text: "Software a la medida", muted: true },
    { text: "con .NET, Angular e IA" },
    { text: "que automatiza procesos." },
  ],
  intro: "Desarrollador full stack especializado en **backend .NET, microservicios y automatización con Inteligencia Artificial**. Casi 3 años construyendo software en producción para el sector salud.",
  badge: {
    label: "Actualmente en",
    links: [{ text: "QORENOVA SAS" }], // añade url: "https://..." si quieres enlazarla
  } as { label: string; links: { text: string; url?: string }[] } | null,
  ctas: [
    { label: "cd proyectos", href: "/projects", primary: true },
    { label: "contacto", href: "/#contacto", primary: false },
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
  sudo: "permiso denegado.",
  rm: "operación no permitida.",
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
  kicker: "Sobre mí",
  title: "Entiendo el proceso antes de escribir código.",
  bio: "Desarrollador full stack de Barranquilla, Colombia, con experiencia en sistemas de salud en producción y en automatización de procesos con Inteligencia Artificial. Trabajo de forma remota o presencial con empresas, negocios y emprendedores.",
  // Lo que me diferencia, con un ejemplo real en cada caso.
  strengths: [
    {
      icon: "clipboard" as IconName,
      title: "Del requisito a producción",
      text: "Levantamiento de requisitos con el cliente, desarrollo, documentación y puesta en producción.",
    },
    {
      icon: "idea" as IconName,
      title: "Iniciativa propia",
      text: "Identificación de procesos repetitivos y propuesta de soluciones sin esperar un requerimiento, como la herramienta de despliegues del equipo.",
    },
    {
      icon: "trend" as IconName,
      title: "Aprendizaje rápido",
      text: "Adopción de tecnologías nuevas hasta llevarlas a producción, como la IA y n8n en el bot de gastos de viaje.",
    },
  ],
  stack: [
    { label: "Backend", items: ["C#", ".NET", "ASP.NET Core", "Entity Framework", "APIs REST", "Microservicios", "RabbitMQ / MassTransit"] },
    { label: "Frontend", items: ["Angular", "TypeScript", "JavaScript", "HTML", "CSS"] },
    { label: "IA y automatización", items: ["OpenAI", "Claude", "Groq", "Agentes de IA", "n8n", "Webhooks"] },
    { label: "Bases de datos", items: ["SQL Server", "Oracle"] },
    { label: "Nube y DevOps", items: ["AWS", "IIS", "PowerShell", "Git"] },
  ],
  learning: { label: "Aprendiendo ahora", text: "MCP (Model Context Protocol) para conectar modelos de IA con sistemas propios." },
};

export const contact = {
  kicker: "Contacto",
  title: "Disponible para nuevos proyectos y oportunidades.",
  text: "Abierto a propuestas en desarrollo full stack con .NET y Angular, integración de Inteligencia Artificial y automatización de procesos. Disponibilidad inmediata, remoto o presencial en Barranquilla.",
  // Dos caminos: clientes (WhatsApp) y reclutadores (CV).
  client: {
    title: "¿Tienes un proyecto?",
    text: "Cuéntame qué proceso quieres mejorar y te propongo una solución.",
    button: "Escribir por WhatsApp",
    whatsappMessage: "Hola Henry, vi tu portafolio y me gustaría hablar sobre un proyecto.",
  },
  recruiter: {
    title: "¿Eres reclutador?",
    text: "Experiencia, habilidades y CV descargable en PDF.",
    button: "Ver CV",
  },
};

// ─── Servicios (para clientes) ──────────────────────────────────
// Catálogo escrito desde la necesidad del cliente. Cada solución indica a qué público
// sirve (filtro de la portada) y, si existe, el caso real del portafolio que la respalda.
export type Audience = "negocios" | "empresas" | "proyectos";

export const services = {
  kicker: "Servicios",
  title: "Si lo necesitas, lo construyo.",
  audiences: [
    { id: "negocios" as Audience, label: "Negocios" },
    { id: "empresas" as Audience, label: "Empresas" },
    { id: "proyectos" as Audience, label: "Proyectos" },
  ],
  items: [
    {
      icon: "sheet" as IconName,
      need: "Dejar de llevar el negocio en Excel",
      solution: "Sistema de gestión de inventario, ventas, clientes y cartera.",
      audiences: ["negocios", "empresas"] as Audience[],
      proof: { label: "HIMS en 4 sedes del país", href: "/projects/hims-qorenova" },
    },
    {
      icon: "chat" as IconName,
      need: "Atender clientes por WhatsApp todo el día",
      solution: "Bot con IA que responde, toma pedidos y agenda, en WhatsApp o Telegram.",
      audiences: ["negocios", "empresas"] as Audience[],
      proof: { label: "Bot de gastos en Telegram", href: "/projects/bot-gastos-de-viaje" },
    },
    {
      icon: "calendar" as IconName,
      need: "Que tus clientes reserven sin llamarte",
      solution: "Sistema de citas y reservas en línea, con recordatorios automáticos.",
      audiences: ["negocios", "proyectos"] as Audience[],
    },
    {
      icon: "trend" as IconName,
      need: "Ver cómo va el negocio sin armar reportes",
      solution: "Panel de indicadores con reportes generados automáticamente.",
      audiences: ["negocios", "empresas"] as Audience[],
    },
    {
      icon: "sparkles" as IconName,
      need: "Ahorrar tiempo en tareas repetitivas",
      solution: "Automatización con IA: lectura de facturas, validación de datos y envío de correos.",
      audiences: ["empresas", "negocios"] as Audience[],
      proof: { label: "Reporte de 2 semanas a inmediato", href: "/projects/bot-gastos-de-viaje" },
    },
    {
      icon: "rocket" as IconName,
      need: "Lanzar tu idea o producto",
      solution: "MVP: primera versión funcional de tu aplicación web, lista para usuarios reales.",
      audiences: ["proyectos"] as Audience[],
    },
    {
      icon: "network" as IconName,
      need: "Que tus sistemas se hablen entre sí",
      solution: "Integración de sistemas mediante APIs, webhooks y automatizaciones, previa evaluación técnica de cada plataforma.",
      audiences: ["empresas", "proyectos"] as Audience[],
      proof: { label: "Despliegues en AWS con 1 comando", href: "/projects/despliegues-automaticos" },
    },
    {
      icon: "shield" as IconName,
      need: "Mejorar un sistema que ya tienes",
      solution: "Mantenimiento, corrección de errores y nuevas funcionalidades.",
      audiences: ["negocios", "empresas", "proyectos"] as Audience[],
    },
  ] as { icon: IconName; need: string; solution: string; audiences: Audience[]; proof?: { label: string; href: string } }[],
  cta: {
    title: "¿No ves lo que necesitas?",
    text: "Cuéntame tu idea: si se puede resolver con software, lo construyo.",
    button: "Escribir por WhatsApp",
  },
  // Formas de trabajo, sin precios.
  modes: ["Proyecto completo", "Mejoras a un sistema existente", "Soporte y mantenimiento mensual"],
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
      "Trazas de auditoría": "Trazabilidad transversal (**hims-tracking**): registro de cada operación con usuario, fecha, pantalla de origen y campos modificados.",
      Autorizaciones: "Gestión de autorizaciones de servicios clínicos, con búsqueda por afiliado, diagnóstico o proveedor.",
      "Convenios y contratos": "Contratos con proveedores por periodos, con tarifas, control de ejecución y alertas de bloqueo.",
      "Servicios CUPS": "Catálogo de servicios de salud con registro por secciones y cargue masivo desde Excel.",
      Medicamentos: "Maestro de más de 3.000 medicamentos con codificación CUM, RIPS e IUM y cargue masivo.",
      "Planes de beneficios": "Cobertura de servicios y medicamentos por plan según la escala socioeconómica.",
      "Caja y facturación": "Recaudo con medios de pago combinados, arqueo de caja y reportes de facturación electrónica; módulo crítico por su impacto en los ingresos.",
    },
    status: "live",
    company: "QORENOVA SAS",
    period: "2024 – hoy",
    role: "Desarrollador Full Stack",
    kind: "Producto en producción",
    summary:
      "Módulos del **HIMS de Unisalud**, el ERP de salud de la **Universidad Nacional de Colombia**, en producción en sus **4 sedes del país**. Trabajo en facturación, autorizaciones clínicas y contratos con .NET, Angular y Oracle.",
    tags: ["C# .NET", "Angular", "Oracle", "Entity Framework", "Microservicios", "RabbitMQ", "MassTransit"],
    note: "Por confidencialidad del sector salud, en las capturas se ocultaron datos de pacientes, diagnósticos, profesionales y datos técnicos internos.",
    metrics: [
      { value: "4", label: "sedes del país de la Universidad Nacional" },
      { value: "15+", label: "microservicios .NET" },
      { value: "3", label: "módulos clave a cargo" },
    ],
    context: [
      "Un HIMS integra en un solo sistema la operación clínica, administrativa y financiera de una institución de salud. El de Unisalud se compone de **más de 15 microservicios .NET** con frontends en Angular, desplegados en AWS, y opera por sede.",
    ],
    contributions: [
      { icon: "layers", title: "Desarrollo de punta a punta", text: "Levantamiento de requisitos, API REST con Entity Framework, frontend en Angular y puesta en producción." },
      { icon: "network", title: "Consistencia entre microservicios", text: "Mensajería asíncrona con **RabbitMQ y MassTransit**." },
      { icon: "zap", title: "Rendimiento y datos", text: "Optimización de consultas SQL en Oracle, cargues masivos y reportes en Excel y PDF." },
      { icon: "shield", title: "Soporte en producción", text: "Diagnóstico y corrección de incidentes críticos a través de frontend, microservicios y base de datos." },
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
    summary: "Bot de **Telegram** con un **agente de IA** (Groq) para el registro de gastos de viaje a partir de la fotografía del comprobante. Al cierre del viaje, la relación de gastos se envía automáticamente al jefe inmediato y a contabilidad. En producción en una empresa de **más de 200 empleados**.",
    tags: ["ASP.NET Core 8", "EF Core", "SQL Server", "n8n", "Agente de IA", "Groq", "Telegram", "Power Automate", "SharePoint"],
    metrics: [
      { value: "200+", label: "empleados de la empresa" },
      { value: "Inmediato", label: "reporte a contabilidad (antes, hasta 2 semanas)" },
      { value: "1 foto", label: "para registrar un gasto" },
      { value: "0", label: "Excel llenados a mano" },
    ],
    context: [
      "En GIGA IT tenía a cargo la identificación y automatización de procesos con n8n e IA. La relación de gastos de viaje era un proceso manual entre el trabajador y contabilidad, con reprocesos y errores de digitación.",
    ],
    flow: [
      "**Power Automate** registra la autorización del viaje e invita al trabajador al bot.",
      "El trabajador envía la fotografía del comprobante por **Telegram**.",
      "El **agente de IA** extrae los datos y el trabajador los confirma o corrige en lenguaje natural.",
      "La **API** registra el gasto y archiva el comprobante en SharePoint; un flujo diario envía recordatorios y cierra los viajes vencidos.",
      "Al cierre, se genera la relación en **Excel** con la plantilla oficial y se envía al jefe inmediato y a contabilidad con los requisitos para su aprobación.",
    ],
    contributions: [
      { icon: "server", title: "API en ASP.NET Core 8", text: "Reglas de negocio de viajes, gastos, recordatorios y cierres con EF Core y SQL Server." },
      { icon: "bot", title: "Agente de IA con Groq", text: "Especializado mediante prompts: extracción con visión, interpretación de correcciones en lenguaje natural y respuestas limitadas al dominio." },
      { icon: "workflow", title: "Flujos en n8n", text: "Orquestación de la conversación y del proceso diario de recordatorios y cierre." },
      { icon: "doc", title: "Documentación", text: "Especificación de requisitos (IEEE 830) y documentación de arquitectura." },
    ],
    decisions: [
      { icon: "chat", title: "Telegram como canal", text: "Registro desde el celular en el momento del gasto, sin instalar aplicaciones nuevas." },
      { icon: "workflow", title: "Orquestación en n8n, reglas en la API", text: "Flujos ajustables sin cambios de código y lógica de negocio centralizada y testeable." },
      { icon: "cpu", title: "Proveedor de IA encapsulado", text: "El modelo vive en un único servicio de la API y puede reemplazarse sin afectar el resto." },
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
      "**Estado conversacional:** un único gasto pendiente por viaje determina si cada mensaje es una confirmación o una corrección.",
      "**Referencias circulares en EF Core:** resueltas con consultas AsNoTracking y control de ciclos en la serialización.",
      "**Comandos y correcciones en un mismo chat:** enrutamiento separado para los mensajes que inician con «/».",
    ],
    learnings: [
      "Ingeniería de prompts para especializar un modelo de lenguaje en un proceso de negocio.",
      "Extracción de datos de documentos con modelos de IA con visión.",
      "Validación humana en el ciclo (human-in-the-loop) para asegurar la calidad de los datos generados por IA.",
      "Diseño de interfaces conversacionales y manejo del estado en un chat.",
      "Orquestación de procesos con n8n, con la lógica de negocio desacoplada en una API.",
      "Integración de sistemas: Telegram, Power Automate y SharePoint.",
      "Levantamiento de procesos con los usuarios antes de automatizar.",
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
    summary: "Herramienta de iniciativa propia para desplegar los backs y fronts del HIMS en AWS **mediante comandos en Discord**, con respaldo, verificación y reversión automáticos.",
    tags: ["PowerShell", "n8n", "Discord", "AWS SSM", "S3", "CloudFront", "IIS", ".NET", "Angular", "Python"],
    metrics: [
      { value: "~1 min", label: "desplegar un back (antes 10–20)" },
      { value: "~2 min", label: "desplegar un front (antes 5–7)" },
      { value: "17", label: "microservicios .NET cubiertos" },
      { value: "$0", label: "costo en herramientas" },
    ],
    context: [
      "Los despliegues se realizaban manualmente: compilación local, transferencia por FileZilla, acceso a AWS, detención de IIS, respaldo, copia y reinicio. El proceso dependía de cada persona, era propenso a errores y no dejaba trazabilidad.",
    ],
    flow: [
      "El desarrollador ejecuta **/desplegar** en el canal del ambiente; **n8n** valida permisos, rama y ambiente, y solicita confirmar el commit.",
      "Un motor en **PowerShell** descarga el commit, compila y excluye la configuración del servidor.",
      "**Backs:** a través de un túnel de AWS Systems Manager, un receptor respalda, instala en IIS, verifica y restaura ante fallos. **Fronts:** publicación en S3 e invalidación de CloudFront.",
      "Cada despliegue queda registrado y su paquete se conserva para **/revertir**.",
    ],
    contributions: [
      { icon: "terminal", title: "Bot de Discord con 6 comandos", text: "/desplegar, /revertir, /estado, /ambiente, /renovar y /ayuda." },
      { icon: "cpu", title: "Motor en PowerShell", text: "Despliegues concurrentes con bloqueo por servicio." },
      { icon: "cloud", title: "Receptor en AWS", text: "Instalación en IIS sin privilegios de administrador, con restauración automática si el servicio no inicia." },
      { icon: "shield", title: "Seguridad", text: "Secretos en variables de entorno y despliegue a Producción restringido a la rama master y al líder técnico." },
      { icon: "eye", title: "Monitoreo e historial", text: "Supervisión de la sesión de AWS y del receptor, y registro de cada despliegue." },
      { icon: "book", title: "Documentación", text: "Guía de uso, arquitectura, manual técnico y hoja de ruta." },
    ],
    decisions: [
      { icon: "network", title: "Túnel de AWS Systems Manager", text: "Conexión sin abrir puertos hacia los servidores, reutilizando los permisos existentes." },
      { icon: "server", title: "Receptor sin privilegios", text: "URL reservada de Windows y app_offline.htm para operar sin ser administrador del servidor." },
      { icon: "workflow", title: "Discord y n8n", text: "Integración con el canal que el equipo ya usaba y flujos mantenibles por otros miembros." },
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
      "**Límite de 3 segundos de Discord:** respuesta inmediata y edición posterior del mensaje con el resultado.",
      "**Conflicto de puertos en despliegues concurrentes:** asignación dinámica de un puerto libre por despliegue.",
    ],
    learnings: [
      "Automatización de despliegues en AWS con Systems Manager, sin exponer puertos.",
      "Diseño de despliegues seguros: respaldo, verificación y reversión.",
      "Orquestación de scripts PowerShell desde n8n y bots de Discord.",
      "Control de concurrencia con bloqueos por servicio.",
      "Documentación técnica y de adopción para un equipo de desarrollo.",
    ],
  },
];

// ─── CV ─────────────────────────────────────────────────────────
export const cv = {
  headline: "Desarrollador Full Stack · .NET, Angular e IA",
  summary: "Desarrollador full stack (.NET y Angular) con casi 3 años de experiencia, principalmente en el **HIMS de Unisalud** (Universidad Nacional de Colombia), en producción en 4 sedes del país. Integro **Inteligencia Artificial** y automatizaciones con **n8n** en procesos de negocio: un bot de gastos en uso por más de 200 empleados y una herramienta que redujo los despliegues de 10–20 min a ~1 min.",
  // Cifras del perfil (4 tarjetas). Solo datos comprobables.
  metrics: [
    { value: "+200", label: "empleados usan en producción el bot de gastos" },
    { value: "~1 min", label: "por despliegue de un back (antes, 10–20 min)" },
    { value: "15+", label: "microservicios en el HIMS de Unisalud" },
    { value: "4 sedes", label: "del país usan el HIMS de la Universidad Nacional" },
  ],
  // Versión para RRHH: mismo CV, sin tecnicismos. Se activa con el botón "CV RRHH".
  hr: {
    metrics: [
      { value: "+200", label: "empleados usan el asistente de gastos" },
      { value: "~1 min", label: "para publicar un cambio (antes, 10–20 min)" },
      { value: "15+", label: "servicios integrados en el sistema de salud" },
      { value: "4 sedes", label: "del país usan el sistema de la Universidad Nacional" },
    ],
    summary: "Desarrollador de software con casi 3 años de experiencia, principalmente en el sistema con el que **Unisalud**, la unidad de salud de la Universidad Nacional de Colombia, gestiona su facturación, autorizaciones y contratos en 4 sedes del país. Además, desarrollo automatizaciones con **Inteligencia Artificial** que ahorran tiempo a los equipos: un asistente de gastos de viaje que usan **más de 200 empleados** y una herramienta que redujo de 10–20 minutos a 1 minuto la publicación de cambios.",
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
      context: "HIMS de Unisalud (Universidad Nacional de Colombia), en producción en 4 sedes del país. Pausa para trabajar en GIGA IT y reincorporación por prestación de servicios.",
      bullets: [
        "Desarrollo de APIs y microservicios del **HIMS de Unisalud** con C# .NET, Angular y Oracle en los módulos de facturación, autorizaciones clínicas y contratos.",
        "Desarrollo de funcionalidades **de punta a punta**, desde el levantamiento de requisitos hasta producción, con API REST y Entity Framework.",
        "Integración de microservicios con **RabbitMQ y MassTransit** para garantizar la consistencia de los datos.",
        "Optimización de consultas SQL, corrección de incidentes críticos en producción, cargues masivos y reportes en Excel y PDF.",
        "Diseño e implementación, por iniciativa propia, de la **herramienta de despliegues del equipo** con Discord, n8n y AWS: de **10–20 min a ~1 min** por back, con reversión e historial.",
      ],
      tags: ["C#", ".NET", "API", "SQL", "Oracle", "Angular", "Entity Framework", "Microservicios", "RabbitMQ", "Git"],
      hrBullets: [
        "Desarrollo de los módulos de **facturación, autorizaciones clínicas y contratos** del sistema de gestión de Unisalud (Universidad Nacional de Colombia), en uso en 4 sedes del país.",
        "Gestión de cada módulo de principio a fin: requisitos con el cliente, construcción y puesta en funcionamiento.",
        "Atención de fallas críticas, cargues masivos de información y reportes en Excel y PDF.",
        "Automatización, por iniciativa propia, de la publicación de cambios del equipo: de **10–20 minutos a cerca de 1 minuto**, con historial y reversión.",
      ],
    },
    {
      role: "Desarrollador FullStack",
      company: "GIGA IT SAS",
      type: "Colombia",
      period: "May 2026 – Sep 2026",
      context: "",
      bullets: [
        "Identificación y automatización de procesos con **n8n e IA** para reducir costos y riesgos operativos.",
        "Desarrollo de un **bot de Telegram para la relación de gastos de viaje**, en producción para **más de 200 empleados**: **agente de IA** con Groq especializado mediante prompts, soporte multimoneda y generación del Excel con la plantilla oficial. El reporte a contabilidad pasó de **hasta 2 semanas a inmediato**. API en ASP.NET Core 8 y SQL Server.",
        "Orquestación del bot y de los recordatorios y cierres automáticos en n8n, integrados con Power Automate y SharePoint.",
        "Documentación de requisitos (IEEE 830) y de arquitectura.",
      ],
      tags: ["C#", "ASP.NET Core", "SQL Server", "n8n", "Groq", "Telegram", "Power Automate", "SharePoint"],
      hrBullets: [
        "Identificación de tareas manuales y su automatización con **Inteligencia Artificial** para reducir costos y errores.",
        "Creación de un asistente con **Inteligencia Artificial** en Telegram para el reporte de gastos de viaje: el empleado envía la foto del recibo y, al terminar el viaje, el reporte llega a su jefe y a contabilidad. El proceso pasó de **hasta 2 semanas a inmediato** y hoy lo usan **más de 200 empleados**.",
        "Recordatorios automáticos y cierre de viajes integrados con Microsoft 365.",
        "Documentación de requisitos y del funcionamiento de las soluciones.",
      ],
    },
    {
      role: "Desarrollador Frontend",
      company: "Horizonte SAS",
      type: "Prácticas profesionales · Barranquilla",
      period: "May 2023 – Nov 2023",
      context: "",
      bullets: [
        "Desarrollo de interfaces en Angular con consumo de APIs REST para un software contable.",
      ],
      tags: ["Angular", "TypeScript", "API REST"],
      hrBullets: [
        "Desarrollo de pantallas para un software contable.",
      ],
    },
  ],
  highlights: [
    { name: "HIMS de Unisalud", meta: "QORENOVA · Universidad Nacional · 2024 – hoy", text: "módulos de facturación, autorizaciones clínicas y contratos, en producción en 4 sedes del país, con .NET, Oracle y RabbitMQ." },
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
