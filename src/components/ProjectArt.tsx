import type { ReactNode } from "react";
import {
  Activity,
  Archive,
  Bot,
  CalendarDays,
  CircleCheck,
  ClipboardCheck,
  Cloud,
  Code,
  Database,
  FileSignature,
  FileSpreadsheet,
  Hospital,
  Microscope,
  Receipt,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Upload,
  UserRound,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export type ArtName = "hims" | "bot" | "deploy";

/** Ilustración de cada proyecto, dibujada en SVG con el color de acento del sitio. */
export default function ProjectArt({ name }: { name: ArtName }) {
  if (name === "hims") return <HimsArt />;
  if (name === "bot") return <BotArt />;
  return <DeployArt />;
}

const sans = { fontFamily: "var(--font-sans)" };
const mono = { fontFamily: "var(--font-mono)" };

function Frame({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 480 300" role="img" aria-label={label} className="block h-full w-full">
      <defs>
        <pattern id={`grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="rgba(255,255,255,0.035)" />
        </pattern>
        <radialGradient id={`glow-${id}`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" style={{ stopColor: "rgb(var(--accent))", stopOpacity: 0.18 }} />
          <stop offset="1" style={{ stopColor: "rgb(var(--accent))", stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill="#060608" />
      <rect width="480" height="300" fill={`url(#grid-${id})`} />
      <rect width="480" height="300" fill={`url(#glow-${id})`} />
      {children}
    </svg>
  );
}

function Arrow({ d }: { d: string }) {
  return <path d={d} fill="none" className="stroke-accent/60" strokeWidth="1.5" strokeDasharray="4 4" />;
}

// ─── Bot de gastos ────────────────────────────────────────────
function BotArt() {
  const rows = [0, 1, 2, 3, 4, 5, 6];
  return (
    <Frame id="bot" label="Foto de un comprobante enviada por Telegram, leída con IA y convertida en un reporte de Excel">
      {/* Teléfono */}
      <rect x="36" y="22" width="156" height="256" rx="24" className="fill-zinc-900 stroke-zinc-700" strokeWidth="1.5" />
      <rect x="92" y="30" width="44" height="6" rx="3" className="fill-zinc-800" />
      <circle cx="62" cy="58" r="11" className="fill-accent/20 stroke-accent/50" />
      <Bot x={55} y={51} width={14} height={14} className="text-accent" />
      <text x="80" y="56" fontSize="10" fontWeight="600" className="fill-zinc-100" style={sans}>
        Bot de gastos
      </text>
      <text x="80" y="68" fontSize="8" className="fill-emerald-400" style={sans}>
        en línea
      </text>
      <line x1="46" y1="80" x2="182" y2="80" className="stroke-zinc-800" />

      {/* Foto del comprobante */}
      <rect x="102" y="88" width="80" height="70" rx="10" className="fill-zinc-800" />
      <g transform="rotate(-6 142 122)">
        <path
          d="M123 95h38v50l-4.75-4-4.75 4-4.75-4-4.75 4-4.75-4-4.75 4-4.75-4-4.75 4z"
          className="fill-zinc-200"
        />
        <rect x="129" y="102" width="18" height="3" rx="1.5" className="fill-zinc-500" />
        <rect x="129" y="110" width="26" height="2.5" rx="1.25" className="fill-zinc-400" />
        <rect x="129" y="116" width="21" height="2.5" rx="1.25" className="fill-zinc-400" />
        <rect x="129" y="122" width="25" height="2.5" rx="1.25" className="fill-zinc-400" />
        <rect x="129" y="130" width="26" height="4" rx="2" className="fill-zinc-600" />
      </g>

      {/* Respuesta del bot */}
      <rect x="46" y="166" width="128" height="68" rx="10" className="fill-accent/10 stroke-accent/30" />
      <CircleCheck x={54} y={173} width={12} height={12} className="text-emerald-400" />
      <text x="70" y="182.5" fontSize="8.5" fontWeight="600" className="fill-zinc-100" style={sans}>
        Comprobante leído
      </text>
      {[
        ["Total", 52, true],
        ["Cliente", 44, false],
        ["Categoría", 36, false],
      ].map(([label, w, strong], i) => (
        <g key={String(label)}>
          <text x="56" y={200 + i * 12} fontSize="7.5" className="fill-zinc-400" style={sans}>
            {label}
          </text>
          <rect
            x="108"
            y={195 + i * 12}
            width={Number(w)}
            height="4.5"
            rx="2.25"
            className={strong ? "fill-accent" : "fill-zinc-600"}
          />
        </g>
      ))}
      <rect x="46" y="242" width="62" height="20" rx="10" className="fill-accent" />
      <text x="77" y="255" textAnchor="middle" fontSize="8" fontWeight="700" fill="#000" style={sans}>
        Confirmar
      </text>
      <rect x="112" y="242" width="62" height="20" rx="10" fill="none" className="stroke-zinc-600" />
      <text x="143" y="255" textAnchor="middle" fontSize="8" className="fill-zinc-300" style={sans}>
        Corregir
      </text>

      {/* IA con visión */}
      <Arrow d="M198 150H234" />
      <rect x="238" y="112" width="76" height="76" rx="18" className="fill-zinc-900 stroke-accent/60" strokeWidth="1.5" />
      <ScanLine x={256} y={122} width={40} height={40} className="text-accent" />
      <text x="276" y="177" textAnchor="middle" fontSize="9" className="fill-zinc-300" style={mono}>
        IA visión
      </text>
      <Sparkles x={304} y={96} width={18} height={18} className="text-accent/80" />
      <path d="M276 188V204" className="stroke-zinc-700" strokeDasharray="3 3" />
      <rect x="240" y="204" width="72" height="22" rx="11" className="fill-zinc-900 stroke-zinc-700" />
      <Workflow x={252} y={209} width={12} height={12} className="text-zinc-400" />
      <text x="270" y="219" fontSize="9" className="fill-zinc-400" style={mono}>
        n8n
      </text>

      {/* Excel */}
      <Arrow d="M314 150H342" />
      <path d="M338 146l5 4-5 4" fill="none" className="stroke-accent/80" strokeWidth="1.5" />
      <rect x="348" y="60" width="106" height="180" rx="10" className="fill-zinc-900 stroke-zinc-700" />
      <path d="M348 70a10 10 0 0 1 10-10h86a10 10 0 0 1 10 10v16H348z" className="fill-emerald-500/15" />
      <FileSpreadsheet x={356} y={66} width={14} height={14} className="text-emerald-400" />
      <text x="374" y="77" fontSize="8" fontWeight="600" className="fill-zinc-100" style={sans}>
        Relación de gastos
      </text>
      {rows.map((i) => (
        <g key={i}>
          <rect x="358" y={97 + i * 16} width="34" height="4" rx="2" className="fill-zinc-700" />
          <rect x="398" y={97 + i * 16} width="22" height="4" rx="2" className="fill-zinc-700" />
          <rect x="426" y={97 + i * 16} width="18" height="4" rx="2" className="fill-emerald-400/50" />
          <line x1="356" y1={107 + i * 16} x2="446" y2={107 + i * 16} className="stroke-zinc-800" />
        </g>
      ))}
      <text x="358" y="226" fontSize="8" fontWeight="700" className="fill-zinc-200" style={sans}>
        Total
      </text>
      <rect x="414" y="221" width="30" height="5" rx="2.5" className="fill-emerald-400" />
      <Receipt x={420} y={250} width={22} height={22} className="text-zinc-700" />
    </Frame>
  );
}

// ─── Herramienta de despliegues ───────────────────────────────
function DeployArt() {
  const steps = [
    { Svg: Code, label: "Compilar" },
    { Svg: Archive, label: "Respaldar" },
    { Svg: Upload, label: "Instalar" },
    { Svg: ShieldCheck, label: "Verificar" },
  ];
  return (
    <Frame id="deploy" label="Un comando en Discord compila, respalda, instala y verifica el despliegue en AWS">
      {/* Canal de Discord */}
      <rect x="22" y="34" width="200" height="232" rx="14" className="fill-zinc-900 stroke-zinc-700" strokeWidth="1.5" />
      <text x="38" y="58" fontSize="10" className="fill-zinc-400" style={mono}>
        # despliegues-test
      </text>
      <line x1="22" y1="70" x2="222" y2="70" className="stroke-zinc-800" />

      <circle cx="42" cy="94" r="10" className="fill-zinc-700" />
      <UserRound x={35} y={87} width={14} height={14} className="text-zinc-300" />
      <rect x="60" y="83" width="150" height="22" rx="6" className="fill-zinc-800" />
      <text x="68" y="98" fontSize="10" fontWeight="700" className="fill-accent" style={mono}>
        /desplegar
      </text>
      <text x="140" y="98" fontSize="8.5" className="fill-zinc-400" style={mono}>
        back · test
      </text>

      <circle cx="42" cy="132" r="10" className="fill-accent/20" />
      <Bot x={35} y={125} width={14} height={14} className="text-accent" />
      <rect x="60" y="120" width="150" height="80" rx="8" className="fill-zinc-950 stroke-zinc-800" />
      <rect x="60" y="120" width="3" height="80" className="fill-emerald-400" />
      <CircleCheck x={70} y={129} width={13} height={13} className="text-emerald-400" />
      <text x="88" y="139" fontSize="9.5" fontWeight="600" className="fill-zinc-100" style={sans}>
        Desplegado
      </text>
      {[
        ["commit", "a1b2c3d"],
        ["tiempo", "~1 min"],
        ["respaldo", "listo"],
      ].map(([k, v], i) => (
        <g key={k}>
          <text x="70" y={160 + i * 13} fontSize="8" className="fill-zinc-500" style={mono}>
            {k}
          </text>
          <text x="130" y={160 + i * 13} fontSize="8" className="fill-zinc-300" style={mono}>
            {v}
          </text>
        </g>
      ))}
      {["/estado", "/revertir"].map((c, i) => (
        <g key={c}>
          <rect x={60 + i * 76} y="210" width="70" height="22" rx="11" fill="none" className="stroke-zinc-700" />
          <text x={95 + i * 76} y="224.5" textAnchor="middle" fontSize="8.5" className="fill-zinc-300" style={mono}>
            {c}
          </text>
        </g>
      ))}

      {/* Pasos */}
      <Arrow d="M222 150H250" />
      <line x1="270" y1="62" x2="270" y2="230" className="stroke-accent/30" strokeWidth="1.5" />
      {steps.map(({ Svg, label }, i) => (
        <g key={label}>
          <circle cx="270" cy={62 + i * 56} r="16" className="fill-zinc-900 stroke-accent/60" strokeWidth="1.5" />
          <Svg x={262} y={54 + i * 56} width={16} height={16} className="text-accent" />
          <text x="292" y={66 + i * 56} fontSize="9.5" className="fill-zinc-300" style={sans}>
            {label}
          </text>
        </g>
      ))}
      <rect x="232" y="256" width="96" height="24" rx="12" className="fill-accent/15 stroke-accent/40" />
      <Zap x={244} y={262} width={12} height={12} className="text-accent" />
      <text x="262" y="272" fontSize="9.5" fontWeight="700" className="fill-zinc-100" style={mono}>
        ~1 min
      </text>

      {/* AWS */}
      <Arrow d="M336 182H356" />
      <Cloud x={362} y={48} width={88} height={88} className="text-zinc-600" />
      <text x="406" y="104" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-zinc-300" style={mono}>
        AWS
      </text>
      {[
        ["IIS · backs", 150],
        ["S3 · fronts", 192],
      ].map(([label, y]) => (
        <g key={String(label)}>
          <rect x="360" y={Number(y)} width="94" height="32" rx="7" className="fill-zinc-900 stroke-zinc-700" />
          <circle cx="374" cy={Number(y) + 16} r="3.5" className="fill-emerald-400" />
          <text x="386" y={Number(y) + 19.5} fontSize="9" className="fill-zinc-300" style={mono}>
            {label}
          </text>
        </g>
      ))}
    </Frame>
  );
}

// ─── HIMS ─────────────────────────────────────────────────────
function HimsArt() {
  const tiles = [
    { Svg: CalendarDays, label: "Agenda médica", mine: false },
    { Svg: Stethoscope, label: "Historia clínica", mine: false },
    { Svg: Microscope, label: "Laboratorio", mine: false },
    { Svg: Receipt, label: "Facturación", mine: true },
    { Svg: ClipboardCheck, label: "Autorizaciones", mine: true },
    { Svg: FileSignature, label: "Contratos", mine: true },
  ];
  return (
    <Frame id="hims" label="Módulos de un sistema de gestión hospitalaria conectados por un bus de mensajes">
      <rect x="26" y="24" width="428" height="252" rx="14" className="fill-zinc-900 stroke-zinc-700" strokeWidth="1.5" />
      {[44, 56, 68].map((cx) => (
        <circle key={cx} cx={cx} cy="40" r="3.5" className="fill-zinc-700" />
      ))}
      <text x="86" y="43.5" fontSize="10" className="fill-zinc-400" style={mono}>
        HIMS
      </text>
      <line x1="26" y1="56" x2="454" y2="56" className="stroke-zinc-800" />
      <line x1="80" y1="56" x2="80" y2="276" className="stroke-zinc-800" />
      {[Hospital, Users, CalendarDays, Activity].map((Svg, i) => (
        <Svg key={i} x={43} y={70 + i * 34} width={20} height={20} className={i === 0 ? "text-accent" : "text-zinc-600"} />
      ))}

      {tiles.map(({ Svg, label, mine }, i) => {
        const x = 96 + (i % 3) * 116;
        const y = 70 + Math.floor(i / 3) * 78;
        return (
          <g key={label}>
            <rect
              x={x}
              y={y}
              width="104"
              height="66"
              rx="10"
              className={mine ? "fill-accent/10 stroke-accent/60" : "fill-zinc-950 stroke-zinc-800"}
            />
            <Svg x={x + 12} y={y + 11} width={18} height={18} className={mine ? "text-accent" : "text-zinc-500"} />
            <text
              x={x + 12}
              y={y + 51}
              fontSize="9.5"
              fontWeight={mine ? 600 : 400}
              className={mine ? "fill-zinc-100" : "fill-zinc-400"}
              style={sans}
            >
              {label}
            </text>
            {i >= 3 && <line x1={x + 52} y1={y + 66} x2={x + 52} y2="246" className="stroke-zinc-700" />}
          </g>
        );
      })}

      <line x1="96" y1="246" x2="400" y2="246" className="stroke-accent/50" strokeWidth="2" strokeDasharray="6 5" />
      {[176, 300, 368].map((cx) => (
        <circle key={cx} cx={cx} cy="246" r="3.5" className="fill-accent" />
      ))}
      <text x="96" y="266" fontSize="8.5" className="fill-zinc-500" style={mono}>
        RabbitMQ · MassTransit
      </text>
      <Database x={410} y={234} width={24} height={24} className="text-zinc-400" />
      <text x="422" y="268" textAnchor="middle" fontSize="8" className="fill-zinc-500" style={mono}>
        Oracle
      </text>
    </Frame>
  );
}
