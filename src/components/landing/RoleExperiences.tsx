"use client";

import { useState } from "react";
import { Plus, Search, Camera, ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

type RoleKey = "admin" | "tecnico" | "cliente";

const ROLES: Array<{ key: RoleKey; letter: string; title: string; description: string }> = [
  {
    key: "admin",
    letter: "A",
    title: "Administrador",
    description: "Visibilidad total de activos, clientes, técnicos y estado de la operación.",
  },
  {
    key: "tecnico",
    letter: "T",
    title: "Técnico",
    description: "Una experiencia móvil enfocada en registrar servicios de manera rápida y completa.",
  },
  {
    key: "cliente",
    letter: "C",
    title: "Cliente",
    description: "Acceso simple a los activos propios y a los servicios que fueron publicados.",
  },
];

const ASSET_ROWS = [
  { name: "MY Aurora", client: "Aurora Corp", location: "Planta A", services: 12, dotColor: "bg-brand-secondary" },
  { name: "Torre Norte", client: "Constructora Azul", location: "Torre Norte", services: 8, dotColor: "bg-emerald-400" },
  { name: "Rack Eléctrico 03", client: "Nova Data Center", location: "Sala Técnica 2", services: 5, dotColor: "bg-amber-400" },
];

export default function RoleExperiences() {
  const [active, setActive] = useState<RoleKey>("admin");

  return (
    <section id="soluciones" className="bg-navy py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-secondary">
            Un producto. Tres experiencias.
          </span>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Cada persona ve exactamente lo que necesita.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
            Una interfaz clara para administrar la operación, ejecutar servicios e informar a
            los clientes.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_360px] lg:gap-8">
          <Reveal delay={80}>
            <div
              role="tabpanel"
              id={`panel-${active}`}
              aria-labelledby={`tab-${active}`}
              key={active}
              className="animate-fade-up motion-reduce:animate-none h-full rounded-2xl border border-white/10 bg-white p-4 text-title shadow-card sm:p-5"
            >
              {active === "admin" && <AdminPanel />}
              {active === "tecnico" && <TecnicoPanel />}
              {active === "cliente" && <ClientePanel />}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div role="tablist" aria-label="Seleccionar experiencia por rol" className="flex h-full flex-col gap-3">
              {ROLES.map((role) => {
                const isActive = role.key === active;
                return (
                  <button
                    key={role.key}
                    id={`tab-${role.key}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls={`panel-${role.key}`}
                    onClick={() => setActive(role.key)}
                    className={`flex items-start gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-brand bg-brand shadow-soft"
                        : "border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"
                    }`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${
                        isActive ? "bg-white/20 text-white" : "bg-white/10 text-white/80"
                      }`}
                    >
                      {role.letter}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 text-base font-bold text-white">
                        {role.title}
                        {isActive && <ArrowRight className="h-4 w-4" aria-hidden />}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-white/70">
                        {role.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AdminPanel() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-title">Activos</h3>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white">
          <Plus className="h-3.5 w-3.5" aria-hidden />
          Nuevo activo
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { value: "42", label: "Total activos" },
          { value: "30", label: "En operación" },
          { value: "3", label: "En mantenimiento" },
          { value: "33", label: "Conforme" },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-black/[0.05] bg-app-bg/60 p-3">
            <p className="text-lg font-extrabold leading-none text-title">{kpi.value}</p>
            <p className="mt-1.5 text-[11px] leading-tight text-subtitle">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-lg border border-black/[0.06] px-3 py-2">
        <Search className="h-3.5 w-3.5 text-subtitle/60" aria-hidden />
        <span className="text-xs text-subtitle/60">Buscar activo…</span>
      </div>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left text-xs">
          <thead>
            <tr className="text-[10px] uppercase tracking-wide text-subtitle/60">
              <th className="pb-2 font-semibold">Activo</th>
              <th className="pb-2 font-semibold">Cliente</th>
              <th className="pb-2 font-semibold">Ubicación</th>
              <th className="pb-2 pr-0 text-right font-semibold">Servicios</th>
            </tr>
          </thead>
          <tbody>
            {ASSET_ROWS.map((row) => (
              <tr key={row.name} className="border-t border-black/[0.05]">
                <td className="py-2.5 font-semibold text-title">
                  <span className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${row.dotColor}`} />
                    {row.name}
                  </span>
                </td>
                <td className="py-2.5 text-subtitle">{row.client}</td>
                <td className="py-2.5 text-subtitle">{row.location}</td>
                <td className="py-2.5 text-right text-subtitle">{row.services}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TecnicoPanel() {
  return (
    <div className="mx-auto max-w-[280px]">
      <p className="text-center text-[11px] font-semibold uppercase tracking-wide text-subtitle/60">
        Registrar servicio
      </p>

      <div className="mt-3 rounded-xl bg-navy p-3.5 text-white">
        <p className="text-[10px] text-white/60">Activo</p>
        <p className="text-sm font-bold">MY Aurora</p>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-black/[0.06] p-3">
          <p className="text-[10px] text-subtitle/60">Fecha</p>
          <p className="text-xs font-semibold text-title">20 may, 11:20</p>
        </div>
        <div className="rounded-xl border border-black/[0.06] p-3">
          <p className="text-[10px] text-subtitle/60">Acción</p>
          <p className="text-xs font-semibold text-title">Mantenimiento</p>
        </div>
      </div>

      <div className="mt-2.5 rounded-xl border border-dashed border-black/10 p-3">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-medium text-subtitle/70">Evidencia adjunta</p>
          <Camera className="h-3.5 w-3.5 text-brand" aria-hidden />
        </div>
        <div className="mt-2 flex gap-1.5">
          <span className="h-8 w-8 rounded-md bg-gradient-to-br from-brand/30 to-brand-secondary/30" />
          <span className="h-8 w-8 rounded-md bg-gradient-to-br from-amber-300/40 to-amber-500/30" />
          <span className="h-8 w-8 rounded-md bg-gradient-to-br from-emerald-300/40 to-emerald-500/30" />
        </div>
      </div>

      <button
        type="button"
        tabIndex={-1}
        className="mt-3 w-full rounded-full bg-brand px-4 py-2.5 text-center text-xs font-bold text-white"
      >
        Iniciar servicio
      </button>
    </div>
  );
}

function ClientePanel() {
  return (
    <div>
      <div className="flex items-center justify-between rounded-xl bg-app-bg/60 p-3.5">
        <div>
          <p className="text-[10px] uppercase tracking-wide text-subtitle/60">Activo</p>
          <p className="text-base font-bold text-title">MY Aurora</p>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          Activo
        </span>
      </div>

      <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-subtitle/60">
        Servicios publicados
      </p>
      <div className="mt-2 space-y-2">
        {[
          { title: "Generador anual service", date: "20 may 2026", photos: 6 },
          { title: "Electrical panel inspection", date: "18 may 2026", photos: 4 },
        ].map((service) => (
          <div
            key={service.title}
            className="flex items-center justify-between rounded-lg border border-black/[0.05] px-3 py-2.5"
          >
            <div>
              <p className="text-xs font-semibold text-title">{service.title}</p>
              <p className="text-[10px] text-subtitle/70">{service.date}</p>
            </div>
            <span className="flex items-center gap-1 text-[10px] font-medium text-subtitle/70">
              <Camera className="h-3 w-3" aria-hidden />
              {service.photos}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
