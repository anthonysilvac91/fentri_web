import { ClipboardList, Wrench, Share2, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const STEPS = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Registra el activo",
    description:
      "Organiza cada activo por cliente, ubicación y características. Así todo se convierte en la fuente única de información.",
    linkLabel: "Ver detalles",
    href: "#producto",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Documenta el servicio",
    description:
      "El técnico registra desde el móvil qué se hizo, cuándo, por quién y con evidencia visual del trabajo.",
    linkLabel: "Ver experiencia del móvil",
    href: "#soluciones",
  },
  {
    number: "03",
    icon: Share2,
    title: "Comparte la historia",
    description:
      "El cliente consulta los servicios publicados y el equipo conserva una trazabilidad completa de cada intervención.",
    linkLabel: "Ver portal del cliente",
    href: "#historial",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-brand">Cómo funciona</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-title sm:text-4xl">
              Del trabajo en campo al historial del activo.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-subtitle lg:text-lg">
            Fentri conecta la operación diaria con una experiencia clara para administradores,
            técnicos y clientes. Sin hojas sueltas, chats dispersos ni evidencia perdida.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((step, index) => (
          <Reveal key={step.number} delay={index * 90}>
            <article className="group h-full rounded-2xl border border-black/[0.05] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-xs font-bold text-white">
                  {step.number}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/8 text-brand">
                  <step.icon className="h-5 w-5" aria-hidden />
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-title">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtitle">{step.description}</p>
              <a
                href={step.href}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand transition-transform group-hover:translate-x-0.5"
              >
                {step.linkLabel}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
