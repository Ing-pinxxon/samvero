import { clsx } from "clsx";
import type { CSSProperties } from "react";

/**
 * Adornos navideños de ALPHA (todos decorativos): esferas colgantes que se
 * mecen al tocarlas, nieve que cae y un moño de regalo. Los estilos y las
 * animaciones viven en app/navidad.css.
 */

export type BaubleSpec = {
  /** Posición horizontal (p. ej. "44%"). */
  left: string;
  /** Largo del hilo en px. */
  length: number;
  /** Diámetro en px. */
  size: number;
  tone: "red" | "silver" | "gold";
  /** Retraso del vaivén, para que no se muevan todas igual. */
  sway?: string;
  /** Ocultar en pantallas pequeñas. */
  desktopOnly?: boolean;
};

export function Baubles({ items, className }: { items: BaubleSpec[]; className?: string }) {
  return (
    <div aria-hidden className={clsx("pointer-events-none absolute inset-x-0 top-0", className)}>
      {items.map((b, i) => (
        <span
          key={i}
          className={clsx("bauble pointer-events-auto", `bauble--${b.tone}`, b.desktopOnly && "hidden lg:block")}
          style={
            {
              left: b.left,
              "--len": `${b.length}px`,
              "--size": `${b.size}px`,
              "--sway": b.sway ?? "0s",
            } as CSSProperties
          }
        >
          <span className="bauble__string" />
          <span className="bauble__cap" />
          <span className="bauble__ball" />
        </span>
      ))}
    </div>
  );
}

/** Nieve suave (tres capas a distinta velocidad). */
export function Snowfall({ className }: { className?: string }) {
  return (
    <div aria-hidden className={clsx("snowfall", className)}>
      <div className="snow-layer snow-layer--1" />
      <div className="snow-layer snow-layer--2" />
      <div className="snow-layer snow-layer--3" />
    </div>
  );
}

/** Moño de regalo rojo con filo dorado. `id` evita choques entre degradados. */
export function GiftBow({ id, className }: { id: string; className?: string }) {
  const g = `bow-${id}`;
  const d = `bow-dark-${id}`;
  return (
    <svg aria-hidden viewBox="0 0 120 74" className={clsx("gift-bow pointer-events-none", className)}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF6166" />
          <stop offset="0.55" stopColor="#E5383B" />
          <stop offset="1" stopColor="#A3172A" />
        </linearGradient>
        <linearGradient id={d} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B11E2F" />
          <stop offset="1" stopColor="#7A0F1C" />
        </linearGradient>
      </defs>
      {/* Cintas */}
      <path d="M55 36 L40 72 L48 67 L53 73 L61 38 Z" fill={`url(#${g})`} stroke="#FFD166" strokeWidth="1.2" />
      <path d="M65 36 L80 72 L72 67 L67 73 L59 38 Z" fill={`url(#${g})`} stroke="#FFD166" strokeWidth="1.2" />
      {/* Lazos */}
      <path d="M58 33 C42 4, 6 6, 10 28 C13 46, 42 44, 58 37 Z" fill={`url(#${g})`} stroke="#FFD166" strokeWidth="1.5" />
      <path d="M62 33 C78 4, 114 6, 110 28 C107 46, 78 44, 62 37 Z" fill={`url(#${g})`} stroke="#FFD166" strokeWidth="1.5" />
      <path d="M56 33 C44 16, 22 16, 22 28 C22 37, 42 38, 56 35 Z" fill={`url(#${d})`} opacity="0.75" />
      <path d="M64 33 C76 16, 98 16, 98 28 C98 37, 78 38, 64 35 Z" fill={`url(#${d})`} opacity="0.75" />
      {/* Nudo */}
      <rect x="51" y="26" width="18" height="16" rx="6" fill={`url(#${g})`} stroke="#FFD166" strokeWidth="1.5" />
      <path d="M55 30 Q60 28 65 30" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
