import type { CSSProperties } from "react";
import { tones, type Tone } from "@/content";

/** Cambia el color de acento dentro de un bloque al color del área. */
export const toneStyle = (tone?: Tone) =>
  tone ? ({ "--accent": tones[tone].rgb } as CSSProperties) : undefined;
