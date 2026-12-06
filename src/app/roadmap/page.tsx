import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Roadmap · Fentri",
  description: "El roadmap de Fentri estará disponible muy pronto.",
  alternates: { canonical: "/roadmap" },
};

export default function RoadmapPage() {
  return <ComingSoon variant="roadmap" />;
}
