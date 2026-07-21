"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/nav";
import { APP_URL } from "@/lib/config";
import { useDemoModal } from "./demo-modal-context";
import Button from "@/components/ui/Button";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { open: openDemoModal } = useDemoModal();

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.04] bg-white/75 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2" aria-label="Fentri, ir al inicio">
          <Image
            src="/brand/logo-horizontal.svg"
            alt="Fentri"
            width={124}
            height={35}
            priority
            className="h-8 w-auto"
          />
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-subtitle transition-colors hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`${APP_URL}/login`}
            className="rounded-full px-4 py-2 text-sm font-semibold text-title transition-colors hover:text-brand"
          >
            Iniciar sesión
          </a>
          <Button type="button" onClick={openDemoModal} icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
            Solicitar demo
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-title lg:hidden"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`grid overflow-hidden border-t border-black/[0.04] bg-white/95 backdrop-blur-md transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1 px-4 pb-4 pt-2 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-title hover:bg-app-bg"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`${APP_URL}/login`}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-subtitle hover:bg-app-bg"
            >
              Iniciar sesión
            </a>
            <Button
              type="button"
              className="mt-2 w-full"
              onClick={() => {
                handleNavClick();
                openDemoModal();
              }}
              icon={<ArrowRight className="h-4 w-4" aria-hidden />}
            >
              Solicitar demo
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
