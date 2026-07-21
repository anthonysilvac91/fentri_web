import type { ReactNode } from "react";
import { Boxes, Wrench, ShieldCheck, Camera, ChevronRight } from "lucide-react";
import { STATS } from "@/lib/config";

const RECENT_SERVICES = [
  { title: "Generador anual service", meta: "MY Aurora · 20 may, 11:20" },
  { title: "Electrical panel inspection", meta: "Torre Norte · 18 may, 08:41" },
];

export default function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-xl lg:mx-0">
      {/* Glow de fondo */}
      <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-gradient-to-br from-brand/15 via-brand-secondary/10 to-transparent blur-2xl" />

      {/* Browser mockup: dashboard */}
      <div className="animate-float-slow motion-reduce:animate-none rounded-2xl border border-black/[0.06] bg-white shadow-card">
        <div className="flex items-center gap-2 rounded-t-2xl border-b border-black/[0.05] bg-[#F8F9FC] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <div className="ml-3 flex-1 truncate rounded-full bg-white px-3 py-1 text-[11px] text-subtitle/70 ring-1 ring-black/[0.04]">
            app.fentri.com/dashboard
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-navy text-[10px] font-bold text-white">
                F
              </span>
              <span className="text-sm font-semibold text-title">Resumen general</span>
            </div>
            <span className="text-[11px] font-medium text-subtitle/70">Julio 2026</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <StatTile icon={<Boxes className="h-3.5 w-3.5" />} value={STATS.assets} label="Activos" />
            <StatTile icon={<Wrench className="h-3.5 w-3.5" />} value={STATS.services} label="Servicios" />
            <StatTile
              icon={<ShieldCheck className="h-3.5 w-3.5" />}
              value={`${STATS.compliance}%`}
              label="Cumplimiento"
              accent
            />
          </div>

          <div className="rounded-xl border border-black/[0.05] bg-[#FAFAFD] p-3">
            <p className="mb-2 text-[11px] font-medium text-subtitle/70">Servicios realizados</p>
            <svg viewBox="0 0 260 64" className="h-14 w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="heroChart" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D6EFD" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#0D6EFD" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,46 L28,38 L56,42 L84,24 L112,30 L140,14 L168,22 L196,10 L224,18 L260,6 L260,64 L0,64 Z"
                fill="url(#heroChart)"
              />
              <path
                d="M0,46 L28,38 L56,42 L84,24 L112,30 L140,14 L168,22 L196,10 L224,18 L260,6"
                fill="none"
                stroke="#0D6EFD"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-medium text-subtitle/70">Servicios recientes</p>
            {RECENT_SERVICES.map((service) => (
              <div
                key={service.title}
                className="flex items-center justify-between rounded-lg border border-black/[0.05] bg-white px-3 py-2"
              >
                <div>
                  <p className="text-xs font-semibold text-title">{service.title}</p>
                  <p className="text-[10px] text-subtitle/70">{service.meta}</p>
                </div>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-subtitle/50" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile mockup: nuevo servicio */}
      <div className="animate-float motion-reduce:animate-none absolute -bottom-10 -right-4 w-40 rounded-[1.75rem] border-[6px] border-navy bg-navy shadow-card sm:-right-8 sm:w-48">
        <div className="mx-auto mb-1 mt-1 h-1 w-10 rounded-full bg-white/20" />
        <div className="space-y-2.5 rounded-[1.35rem] bg-white p-3">
          <p className="text-[9px] font-semibold uppercase tracking-wide text-subtitle/60">Nuevo servicio</p>

          <div className="rounded-lg bg-brand px-2.5 py-2">
            <p className="text-[8px] text-white/70">Activo seleccionado</p>
            <p className="text-[11px] font-bold text-white">MY Aurora</p>
          </div>

          <FieldRow label="Tipo de servicio" value="Mantenimiento" />
          <FieldRow label="Técnico asignado" value="Carlos Méndez" />
          <FieldRow label="Fecha" value="20 may 2026, 11:20" />

          <div className="flex items-center justify-between rounded-lg border border-dashed border-black/10 px-2.5 py-2">
            <span className="text-[9px] font-medium text-subtitle/70">Agregar evidencia</span>
            <Camera className="h-3 w-3 text-brand" />
          </div>

          <div className="rounded-full bg-navy px-3 py-2 text-center text-[10px] font-semibold text-white">
            Iniciar servicio
          </div>
        </div>
      </div>
    </div>
  );
}

function StatTile({
  icon,
  value,
  label,
  accent = false,
}: {
  icon: ReactNode;
  value: string | number;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl border border-black/[0.05] bg-[#FAFAFD] p-2.5">
      <div
        className={`mb-1.5 grid h-6 w-6 place-items-center rounded-md ${
          accent ? "bg-brand text-white" : "bg-white text-brand ring-1 ring-black/[0.05]"
        }`}
      >
        {icon}
      </div>
      <p className="text-sm font-bold leading-none text-title">{value}</p>
      <p className="mt-1 text-[10px] leading-none text-subtitle/70">{label}</p>
    </div>
  );
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-black/[0.05] px-2.5 py-1.5">
      <p className="text-[8px] text-subtitle/60">{label}</p>
      <p className="truncate text-[10px] font-medium text-title">{value}</p>
    </div>
  );
}
