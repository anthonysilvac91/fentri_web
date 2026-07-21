import { Boxes, Wrench, Images, KeyRound, Users, LayoutDashboard } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const FEATURES = [
  {
    icon: Boxes,
    title: "Gestión de activos",
    description: "Ficha completa: características, ubicación, estado y acceso inmediato al historial.",
  },
  {
    icon: Wrench,
    title: "Servicios en campo",
    description: "Registro móvil de trabajos con descripciones, responsables y fechas verificables.",
  },
  {
    icon: Images,
    title: "Galería multimedia",
    description: "Fotos y videos organizados dentro de la ficha del activo y disponibles desde el historial.",
  },
  {
    icon: KeyRound,
    title: "Permisos por rol",
    description: "Cada usuario accede solo a la organización, activos y funciones que le corresponden.",
  },
  {
    icon: Users,
    title: "Portal del cliente",
    description: "Una vista simple con servicios activos propios y servicios publicados por el proveedor.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard operativo",
    description: "Actividad, métricas, servicios próximos y alertas para tomar decisiones con contexto.",
  },
];

export default function FeaturesGrid() {
  return (
    <section id="producto" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand">Todo lo esencial</span>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-title sm:text-4xl">
            Diseñado para operar con claridad.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-subtitle">
            Fentri organiza la información importante sin hacer más pesada la operación diaria.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 60}>
              <article className="h-full rounded-2xl border border-black/[0.05] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/8 text-brand">
                  <feature.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-bold text-title">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-subtitle">{feature.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
