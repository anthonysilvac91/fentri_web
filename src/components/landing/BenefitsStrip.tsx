import { History, Images, ShieldCheck, Users } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const BENEFITS = [
  { icon: History, title: "Historial por activo", subtitle: "Todo en un solo lugar" },
  { icon: Images, title: "Evidencia multimedia", subtitle: "Fotos, videos y archivos" },
  { icon: ShieldCheck, title: "Accesos por rol", subtitle: "Admin, técnico y cliente" },
  { icon: Users, title: "Portal del cliente", subtitle: "Visibilidad en tiempo real" },
];

export default function BenefitsStrip() {
  return (
    <section aria-label="Beneficios clave" className="border-y border-black/[0.04] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Reveal>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {BENEFITS.map(({ icon: Icon, title, subtitle }) => (
              <li key={title} className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/8 text-brand">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-title">{title}</p>
                  <p className="text-xs text-subtitle">{subtitle}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
