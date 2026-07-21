import { CheckCircle2, FileText } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const TIMELINE = [
  {
    title: "Generador anual service",
    meta: "Mantenimiento preventivo completo con limpieza y pruebas.",
    date: "20 may, 11:20",
    swatches: 3,
    extra: 3,
  },
  {
    title: "Electrical panel inspection",
    meta: "Inspección visual y pruebas de funcionamiento del panel.",
    date: "18 may, 08:41",
    swatches: 2,
    extra: 1,
  },
  {
    title: "Hydraulic system maintenance",
    meta: "Revisión de presiones en el circuito hidráulico.",
    date: "15 may, 15:20",
    swatches: 2,
    extra: 0,
  },
];

const TRUST_POINTS = [
  {
    title: "Contexto para la próxima intervención",
    description: "El equipo entiende qué se hizo antes de comenzar el siguiente trabajo.",
  },
  {
    title: "Confianza para el cliente",
    description: "Los servicios publicados se convierten en una prueba clara del valor entregado.",
  },
];

export default function AssetHistory() {
  return (
    <section id="historial" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-wide text-brand">
            Trazabilidad que permanece
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-title sm:text-4xl">
            El activo no pierde su historia cuando cambia el equipo.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-subtitle">
            Cada intervención queda ligada al activo: servicio, técnico, fecha, descripción,
            documentos y evidencia multimedia.
          </p>

          <ul className="mt-8 space-y-5">
            {TRUST_POINTS.map((point) => (
              <li key={point.title} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <div>
                  <p className="text-sm font-bold text-title">{point.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-subtitle">{point.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-2xl border border-black/[0.05] bg-white p-5 shadow-card sm:p-6">
            <div className="flex items-center justify-between border-b border-black/[0.05] pb-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-white">
                  A
                </span>
                <div>
                  <p className="text-sm font-bold text-title">MY Aurora</p>
                  <p className="text-xs text-subtitle">Generador · Planta A</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700">
                Activo
              </span>
            </div>

            <ol className="mt-5 space-y-6">
              {TIMELINE.map((item, index) => (
                <li key={item.title} className="relative pl-6">
                  <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-brand" />
                  {index < TIMELINE.length - 1 && (
                    <span className="absolute left-[4.5px] top-4 h-[calc(100%+0.5rem)] w-px bg-black/[0.08]" />
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-title">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-subtitle">{item.meta}</p>
                      <div className="mt-2 flex items-center gap-1.5">
                        {Array.from({ length: item.swatches }).map((_, i) => (
                          <span
                            key={i}
                            className="h-5 w-5 rounded-md bg-gradient-to-br from-brand/25 to-brand-secondary/25"
                          />
                        ))}
                        {item.extra > 0 && (
                          <span className="text-[11px] font-medium text-subtitle/70">+{item.extra}</span>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap text-xs text-subtitle/70">{item.date}</span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex items-center gap-2 rounded-lg border border-dashed border-black/10 px-3 py-2.5">
              <FileText className="h-4 w-4 text-brand" aria-hidden />
              <span className="text-xs font-medium text-subtitle">3 documentos técnicos adjuntos</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
