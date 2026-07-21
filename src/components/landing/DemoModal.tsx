"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { X, CheckCircle2, Loader2 } from "lucide-react";
import { useDemoModal } from "./demo-modal-context";

type FormState = {
  nombre: string;
  empresa: string;
  correo: string;
  activos: string;
  mensaje: string;
};

const INITIAL_FORM: FormState = {
  nombre: "",
  empresa: "",
  correo: "",
  activos: "",
  mensaje: "",
};

type SubmitStatus = "idle" | "submitting" | "success";

/**
 * Envía la solicitud de demo. Hoy resuelve localmente; queda listo para
 * reemplazar el cuerpo por una llamada real (fetch a /api/demo-requests, etc.).
 */
async function submitDemoRequest(data: FormState): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  if (process.env.NODE_ENV === "development") {
    console.info("[demo-request] pendiente de conectar a API", data);
  }
}

export default function DemoModal() {
  const { isOpen, close } = useDemoModal();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstFieldRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, close]);

  useEffect(() => {
    if (!isOpen) {
      const timeout = setTimeout(() => {
        setForm(INITIAL_FORM);
        setStatus("idle");
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange =
    (field: keyof FormState) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    try {
      await submitDemoRequest(form);
      setStatus("success");
    } catch {
      setStatus("idle");
    }
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-navy/60 p-4 backdrop-blur-sm animate-fade-up motion-reduce:animate-none"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-card sm:p-8"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar formulario"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-subtitle transition-colors hover:bg-app-bg hover:text-title"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        {status === "success" ? (
          <div className="flex flex-col items-center py-6 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-500/10 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" aria-hidden />
            </span>
            <h2 className="mt-5 text-xl font-bold text-title">Solicitud recibida</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-subtitle">
              Gracias{form.nombre ? `, ${form.nombre}` : ""}. Nuestro equipo revisará los datos de{" "}
              {form.empresa || "tu empresa"} y te contactará a {form.correo || "tu correo"} para
              coordinar la demo.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-6 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0b5ed7]"
            >
              Entendido
            </button>
          </div>
        ) : (
          <>
            <h2 id="demo-modal-title" className="text-xl font-bold text-title">
              Solicita una demo
            </h2>
            <p className="mt-1.5 text-sm text-subtitle">
              Cuéntanos sobre tu operación y coordinamos una sesión personalizada.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="demo-nombre" className="mb-1.5 block text-sm font-medium text-title">
                  Nombre
                </label>
                <input
                  ref={firstFieldRef}
                  id="demo-nombre"
                  name="nombre"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.nombre}
                  onChange={handleChange("nombre")}
                  className="w-full rounded-lg border border-border-theme bg-white px-3.5 py-2.5 text-sm text-title outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/15"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="demo-empresa" className="mb-1.5 block text-sm font-medium text-title">
                    Empresa
                  </label>
                  <input
                    id="demo-empresa"
                    name="empresa"
                    type="text"
                    required
                    autoComplete="organization"
                    value={form.empresa}
                    onChange={handleChange("empresa")}
                    className="w-full rounded-lg border border-border-theme bg-white px-3.5 py-2.5 text-sm text-title outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/15"
                  />
                </div>
                <div>
                  <label htmlFor="demo-correo" className="mb-1.5 block text-sm font-medium text-title">
                    Correo
                  </label>
                  <input
                    id="demo-correo"
                    name="correo"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.correo}
                    onChange={handleChange("correo")}
                    className="w-full rounded-lg border border-border-theme bg-white px-3.5 py-2.5 text-sm text-title outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/15"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="demo-activos" className="mb-1.5 block text-sm font-medium text-title">
                  Cantidad aproximada de activos
                </label>
                <input
                  id="demo-activos"
                  name="activos"
                  type="text"
                  inputMode="numeric"
                  placeholder="Ej. 150"
                  value={form.activos}
                  onChange={handleChange("activos")}
                  className="w-full rounded-lg border border-border-theme bg-white px-3.5 py-2.5 text-sm text-title outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/15"
                />
              </div>

              <div>
                <label htmlFor="demo-mensaje" className="mb-1.5 block text-sm font-medium text-title">
                  Mensaje
                </label>
                <textarea
                  id="demo-mensaje"
                  name="mensaje"
                  rows={3}
                  value={form.mensaje}
                  onChange={handleChange("mensaje")}
                  className="w-full resize-none rounded-lg border border-border-theme bg-white px-3.5 py-2.5 text-sm text-title outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/15"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#0b5ed7] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />
                    Enviando…
                  </>
                ) : (
                  "Enviar solicitud"
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
