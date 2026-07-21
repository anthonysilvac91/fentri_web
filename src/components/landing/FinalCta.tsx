"use client";

import { ArrowRight, ClipboardCheck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { useDemoModal } from "./demo-modal-context";

export default function FinalCta() {
  const { open: openDemoModal } = useDemoModal();

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-[#0b5ed7] px-6 py-10 shadow-card sm:px-12 sm:py-12">
          <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="flex flex-col items-center gap-5 lg:flex-row lg:items-center lg:gap-6">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15 text-white">
                <ClipboardCheck className="h-7 w-7" aria-hidden />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  Convierte cada servicio en una historia que genera confianza.
                </h2>
                <p className="mt-2 max-w-lg text-sm text-white/80 sm:text-base">
                  Descubre cómo Fentri puede ordenar la operación de tu equipo.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={openDemoModal}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-bold text-brand shadow-soft transition-all hover:-translate-y-0.5 hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Solicitar una demo
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
