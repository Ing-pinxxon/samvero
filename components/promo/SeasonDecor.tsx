import { clsx } from "clsx";
import type { CSSProperties } from "react";

/**
 * Detalles de temporada en clave ALPHA "hogar": luces cálidas como las de una
 * sala decorada, nada de caricaturas. Todo es decorativo (aria-hidden) y las animaciones viven en
 * app/seasons.css, dentro de prefers-reduced-motion: no-preference.
 */

type Pt = [number, number];

/** Puntos sobre una curva cuadrática (para colgar el alumbrado). */
function quad(p0: Pt, p1: Pt, p2: Pt, n: number): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    const a = (1 - t) ** 2;
    const b = 2 * (1 - t) * t;
    const c = t ** 2;
    return [a * p0[0] + b * p1[0] + c * p2[0], a * p0[1] + b * p1[1] + c * p2[1]];
  });
}

// Dos tramos de alumbrado colgando de lado a lado (coordenadas fijas para que
// servidor y navegador dibujen lo mismo).
const STRANDS: [Pt, Pt, Pt][] = [
  [[0, 18], [300, 120], [600, 22]],
  [[600, 22], [900, 128], [1200, 16]],
];
const DOTS = STRANDS.flatMap((s) => quad(s[0], s[1], s[2], 16));

/** Alumbrado navideño: un hilo con bombillos cálidos (y algunos rojos y verdes) que titilan. */
export function StringLights({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 150"
      preserveAspectRatio="none"
      className={clsx("pointer-events-none", className)}
    >
      {STRANDS.map(([a, b, c], i) => (
        <path
          key={i}
          d={`M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`}
          fill="none"
          stroke="rgba(40,26,16,0.75)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {DOTS.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y + 3}
          r={3.2}
          className={clsx("season-light", i % 5 === 2 && "season-light--red", i % 7 === 4 && "season-light--green")}
          style={{ "--d": `${(i * 0.37) % 3}s` } as CSSProperties}
        />
      ))}
    </svg>
  );
}

/** Destello de cuatro puntas (estrella), en luz cálida. */
export function StarGlint({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={clsx("season-star pointer-events-none", className)}>
      <defs>
        <radialGradient id="glint-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="35%" stopColor="#FFD9A3" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFD9A3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glint-ray" x1="0" x2="1">
          <stop offset="0%" stopColor="#FFD9A3" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFD9A3" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="46" fill="url(#glint-core)" />
      <rect x="0" y="99" width="200" height="2" fill="url(#glint-ray)" />
      <rect x="0" y="99" width="200" height="2" fill="url(#glint-ray)" transform="rotate(90 100 100)" />
      <rect x="40" y="99.5" width="120" height="1" fill="url(#glint-ray)" transform="rotate(45 100 100)" opacity="0.6" />
      <rect x="40" y="99.5" width="120" height="1" fill="url(#glint-ray)" transform="rotate(-45 100 100)" opacity="0.6" />
    </svg>
  );
}

/** Luna de Halloween: luna llena cálida con halo de brasa, sin figuras. */
export function MoonHalo({ className }: { className?: string }) {
  return (
    <div aria-hidden className={clsx("season-moon pointer-events-none", className)}>
      <span className="season-moon__ring" />
    </div>
  );
}
