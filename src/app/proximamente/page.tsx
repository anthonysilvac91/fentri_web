import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Próximamente · Fentri",
  description: "Esta sección de Fentri estará disponible muy pronto.",
  alternates: { canonical: "/proximamente" },
  robots: { index: false, follow: true },
};

export default function ComingSoonPage() {
  return <ComingSoon variant="generic" />;
}
