"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import "./coming-soon.css";

type Lang = "es" | "en";
type Variant = "roadmap" | "generic";

/* Same language choice as the landing (stored by its ES/EN switch). */
const readLang = (): Lang => {
  try {
    return localStorage.getItem("fentri-lang") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
};
const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
};

const TEXT: Record<Lang, Record<Variant | "title" | "back" | "home", string>> = {
  es: {
    title: "Próximamente",
    roadmap: "Estamos preparando el roadmap de Fentri. Muy pronto podrás ver en qué estamos trabajando.",
    generic: "Esta sección de Fentri estará disponible muy pronto.",
    back: "Volver al inicio",
    home: "Fentri, ir al inicio",
  },
  en: {
    title: "Coming soon",
    roadmap: "We're preparing the Fentri roadmap. Soon you'll be able to see what we're working on.",
    generic: "This section of Fentri will be available very soon.",
    back: "Back to home",
    home: "Fentri, go to home",
  },
};

const BLOB = "M72 58C120 8 214 2 290 22s118 78 104 150-82 122-170 124S40 262 18 196 24 108 72 58z";

/* Roadmap: a timeline card (done, in progress, next) and a flag at the goal. */
function RoadmapArt() {
  return (
    <svg className="cs-art" viewBox="0 0 400 300" aria-hidden="true">
      <defs>
        <linearGradient id="cs-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E4EFFF" />
          <stop offset="1" stopColor="#C2DAFF" />
        </linearGradient>
        <filter id="cs-s" x="-50%" y="-50%" width="200%" height="220%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#0D285A" floodOpacity=".18" />
        </filter>
      </defs>
      <path d={BLOB} fill="url(#cs-g)" />
      <g transform="rotate(-4 200 150)" filter="url(#cs-s)">
        <rect x="92" y="48" width="200" height="206" rx="20" fill="#fff" />
      </g>
      <g transform="rotate(-4 200 150)">
        <path d="M128 92v124" stroke="#D9DEE7" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
        <path d="M128 92v62" stroke="#0D6EFD" strokeWidth="3" strokeLinecap="round" />
        <circle cx="128" cy="92" r="14" fill="#0D6EFD" />
        <path d="M121 92.5l5 5 8.5-9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="154" y="82" width="104" height="9" rx="4.5" fill="#D9DEE7" />
        <rect x="154" y="97" width="66" height="7" rx="3.5" fill="#E9ECF2" />
        <circle cx="128" cy="154" r="14" fill="#fff" stroke="#0D6EFD" strokeWidth="4" />
        <circle cx="128" cy="154" r="5" fill="#0D6EFD" />
        <rect x="154" y="144" width="92" height="9" rx="4.5" fill="#D9DEE7" />
        <rect x="154" y="159" width="74" height="7" rx="3.5" fill="#E9ECF2" />
        <circle cx="128" cy="216" r="14" fill="#fff" stroke="#C9D3E3" strokeWidth="4" />
        <rect x="154" y="206" width="84" height="9" rx="4.5" fill="#E2E8F3" />
        <rect x="154" y="221" width="56" height="7" rx="3.5" fill="#EEF1F6" />
      </g>
      <g filter="url(#cs-s)">
        <circle cx="306" cy="74" r="34" fill="#0D6EFD" />
      </g>
      <path d="M296 92V58m0 2h22l-5 8 5 8h-22" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Generic: a page being prepared, with a clock badge. */
function GenericArt() {
  return (
    <svg className="cs-art" viewBox="0 0 400 300" aria-hidden="true">
      <defs>
        <linearGradient id="cs-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E4EFFF" />
          <stop offset="1" stopColor="#C2DAFF" />
        </linearGradient>
        <filter id="cs-s" x="-50%" y="-50%" width="200%" height="220%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#0D285A" floodOpacity=".18" />
        </filter>
      </defs>
      <path d={BLOB} fill="url(#cs-g)" />
      <g transform="rotate(6 250 160)" filter="url(#cs-s)">
        <rect x="196" y="70" width="128" height="168" rx="18" fill="#fff" />
      </g>
      <g transform="rotate(6 250 160)">
        <rect x="216" y="96" width="88" height="8" rx="4" fill="#D9DEE7" />
        <rect x="216" y="114" width="64" height="7" rx="3.5" fill="#E9ECF2" />
        <rect x="216" y="140" width="88" height="8" rx="4" fill="#D9DEE7" />
        <rect x="216" y="158" width="72" height="7" rx="3.5" fill="#E9ECF2" />
        <rect x="216" y="184" width="88" height="8" rx="4" fill="#D9DEE7" />
        <rect x="216" y="202" width="52" height="7" rx="3.5" fill="#E9ECF2" />
      </g>
      <g transform="rotate(-5 160 150)" filter="url(#cs-s)">
        <rect x="80" y="56" width="150" height="188" rx="20" fill="#fff" />
      </g>
      <g transform="rotate(-5 160 150)">
        <rect x="94" y="70" width="122" height="66" rx="13" fill="#0D6EFD" />
        <path d="M94 116l30-24 26 18 22-14 44 28v1a13 13 0 0 1-13 13H107a13 13 0 0 1-13-13z" fill="#3BA3FF" opacity=".75" />
        <rect x="100" y="154" width="96" height="9" rx="4.5" fill="#D9DEE7" />
        <rect x="100" y="171" width="66" height="7" rx="3.5" fill="#E9ECF2" />
        <rect x="100" y="198" width="110" height="26" rx="13" fill="#F2F7FF" />
      </g>
      <g filter="url(#cs-s)">
        <circle cx="300" cy="78" r="34" fill="#0D6EFD" />
      </g>
      <circle cx="300" cy="78" r="16" fill="none" stroke="#fff" strokeWidth="3.4" />
      <path d="M300 69v10l7 5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ComingSoon({ variant }: { variant: Variant }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "es" as Lang);
  const t = TEXT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="cs">
      <header className="cs-top">
        <div className="wrap">
          <Link className="cs-logo" href="/" aria-label={t.home}>
            <Image src="/brand/fentri-logo.svg" alt="" width={158} height={28} unoptimized priority />
          </Link>
        </div>
      </header>
      <main className="cs-main wrap">
        {variant === "roadmap" ? <RoadmapArt /> : <GenericArt />}
        <h1>{t.title}</h1>
        <p>{t[variant]}</p>
        <Link className="btn btn-p" href="/">
          <svg className="i cs-back" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <span>{t.back}</span>
        </Link>
      </main>
      <footer className="cs-foot">
        <div className="wrap">
          <Image src="/brand/fentri-logo-white.svg" alt="Fentri" width={124} height={22} unoptimized />
          <span>© 2026 Fentri</span>
        </div>
      </footer>
    </div>
  );
}
