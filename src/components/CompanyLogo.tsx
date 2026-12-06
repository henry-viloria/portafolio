import Image from "next/image";
import { companies } from "@/content";

/** Busca la empresa por el inicio de su nombre ("QORENOVA SAS" → QORENOVA). */
function find(company: string) {
  const name = company.toUpperCase();
  return Object.entries(companies).find(([key]) => name.startsWith(key))?.[1];
}

/**
 * Logo de la empresa.
 * - Si es un logotipo con el nombre (wordmark), muestra solo la imagen.
 * - Si es un símbolo, muestra el símbolo y, con `withName`, el nombre al lado.
 * - Si la empresa no tiene logo, muestra solo el nombre (o nada).
 */
export default function CompanyLogo({
  company,
  size = 18,
  withName = false,
}: {
  company: string;
  size?: number;
  withName?: boolean;
}) {
  const c = find(company);
  if (!c) return withName ? <>{company}</> : null;

  const height = c.wordmark ? Math.round(size * 0.95) : size;
  const width = Math.round(height * c.ratio);
  return (
    <span className="inline-flex items-center gap-2 align-middle">
      <Image
        src={c.logo}
        alt={c.wordmark || !withName ? `Logo de ${company}` : ""}
        width={width}
        height={height}
        className="shrink-0 object-contain"
        style={{ width, height }}
      />
      {withName && !c.wordmark && <span>{company}</span>}
      {withName && c.wordmark && <span className="sr-only">{company}</span>}
    </span>
  );
}
