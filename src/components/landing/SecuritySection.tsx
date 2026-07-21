import { CheckCircle2, ShieldCheck, UserCog, Wrench, Eye } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const ISOLATION_POINTS = [
  "Aislamiento por organización",
  "Roles administrativos y operativos",
  "Visibilidad configurable",
  "Acceso limitado para clientes",
];

const ACCESS_LEVELS = [
  { icon: UserCog, role: "Administrador", access: "Acceso total" },
  { icon: Wrench, role: "Técnico", access: "Operación" },
  { icon: Eye, role: "Cliente final", access: "Solo lectura" },
];

export default function SecuritySection() {
  return (
    <section id="seguridad" className="bg-deep-navy py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-8">
          <Reveal>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-10">
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-secondary">
                Preparado para múltiples clientes
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Información separada.
                <br />
                Acceso controlado.
                <br />
                Operación confiable.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
                La arquitectura multitenant de Fentri mantiene cada organización aislada y
                aplica permisos según el rol y la relación con el activo.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ISOLATION_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-white/85">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-secondary" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-2xl border border-white/10 bg-navy p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white">
                  <ShieldCheck className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/50">
                    Acceso según contexto
                  </p>
                  <p className="text-sm font-bold text-white">La misma plataforma, distintos alcances</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {ACCESS_LEVELS.map((level) => (
                  <li
                    key={level.role}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
                  >
                    <span className="flex items-center gap-3 text-sm font-semibold text-white">
                      <level.icon className="h-4 w-4 text-brand-secondary" aria-hidden />
                      {level.role}
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                      {level.access}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
