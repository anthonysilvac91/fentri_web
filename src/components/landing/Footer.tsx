import Image from "next/image";

const FOOTER_LINKS = [
  { label: "Producto", href: "#producto" },
  { label: "Seguridad", href: "#seguridad" },
  { label: "Privacidad", href: "/privacidad" },
  { label: "Contacto", href: "mailto:hola@fentri.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-black/[0.06] bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <a href="#top" aria-label="Fentri, ir al inicio">
          <Image src="/brand/logo-horizontal.svg" alt="Fentri" width={112} height={31} className="h-7 w-auto" />
        </a>

        <nav aria-label="Enlaces de pie de página">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm font-medium text-subtitle hover:text-brand">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-subtitle/70">
          © {new Date().getFullYear()} Fentri. Historia confiable para cada activo.
        </p>
      </div>
    </footer>
  );
}
