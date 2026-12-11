import { clsx } from "clsx";

/**
 * Detalles de temporada en clave ALPHA: líneas finas y puntos de luz, nada de
 * caricaturas. Todo es decorativo (aria-hidden) y las animaciones viven en
 * app/seasons.css, dentro de prefers-reduced-motion: no-preference.
 */

/** Destello de cuatro puntas (estrella), en luz LED amarilla. */
export function StarGlint({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={clsx("season-star pointer-events-none", className)}>
      <defs>
        <radialGradient id="glint-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="35%" stopColor="#FFE27A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFE27A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glint-ray" x1="0" x2="1">
          <stop offset="0%" stopColor="#FFE27A" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFE27A" stopOpacity="0" />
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

/** Luna de Halloween: halo ámbar y un aro fino, sin figuras. */
export function MoonHalo({ className }: { className?: string }) {
  return (
    <div aria-hidden className={clsx("season-moon pointer-events-none", className)}>
      <span className="season-moon__ring" />
    </div>
  );
}
