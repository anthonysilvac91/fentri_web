"use client";

import { ArrowRight, Timer, Images, Users, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import HeroVisual from "./HeroVisual";
import { useDemoModal } from "./demo-modal-context";

const QUICK_BENEFITS = [
  { icon: Timer, label: "Configuración en minutos" },
  { icon: Images, label: "Evidencia multimedia" },
  { icon: Users, label: "Portal para clientes" },
  { icon: ShieldCheck, label: "Permisos por rol" },
];

export default function Hero() {
  const { open: openDemoModal } = useDemoModal();

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-gradient-to-b from-brand-secondary/10 via-app-bg to-app-bg" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-grid-fade" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand">
            Operaciones con trazabilidad real
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-title sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            Cada activo.
            <br />
            Cada servicio.
            <br />
            <span className="text-brand">Toda la historia.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-subtitle">
            Centraliza activos, equipos, clientes y evidencias de servicio en una sola
            plataforma. El trabajo realizado hoy se convierte en el historial confiable de
            mañana.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              size="lg"
              onClick={openDemoModal}
              icon={<ArrowRight className="h-4 w-4" aria-hidden />}
            >
              Solicitar una demo
            </Button>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border-theme bg-white px-6 py-3.5 text-base font-semibold text-title transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:text-brand"
            >
              Ver cómo funciona
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 sm:max-w-md">
            {QUICK_BENEFITS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-subtitle">
                <Icon className="h-4 w-4 shrink-0 text-brand" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="lg:pl-4">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}
