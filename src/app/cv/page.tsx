import type { Metadata } from "next";
import { cv, site } from "@/content";
import CvDocument from "@/components/CvDocument";
import { BackLink } from "@/components/ProjectBits";

export const metadata: Metadata = {
  title: "CV",
  description: `Currículum de ${site.name}: ${cv.headline}.`,
  alternates: { canonical: "/cv" },
};

export default function CvPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <BackLink href="/" label="Volver al inicio" />
      <CvDocument />
    </div>
  );
}
