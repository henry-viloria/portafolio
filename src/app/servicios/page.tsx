import type { Metadata } from "next";
import { services } from "@/content";
import ServicesCatalog from "@/components/ServicesCatalog";
import { BackLink } from "@/components/ProjectBits";

export const metadata: Metadata = {
  title: "Servicios",
  description: services.intro,
  alternates: { canonical: "/servicios" },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <BackLink href="/" label="Volver al inicio" />
      <ServicesCatalog />
    </div>
  );
}
