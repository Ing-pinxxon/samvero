"use client";

import { clsx } from "clsx";
import type { CSSProperties, PointerEvent } from "react";

/** Reinicia una animación CSS de un bombillo (mecerse o destellar). */
function play(el: HTMLElement, cls: string, ms: number) {
  el.classList.remove(cls);
  void el.offsetWidth; // fuerza al navegador a reiniciar la animación
  el.classList.add(cls);
  window.setTimeout(() => el.classList.remove(cls), ms);
}

/**
 * Alumbrado de bombillos LED amarillos colgado de lado a lado. Es interactivo:
 * al pasar el cursor los bombillos se mecen y al tocarlos destellan. El ritmo
 * (titilar, ola, persecución, fijas) lo cambia <LightsControl /> para todas
 * las luces de la página. Va dentro de un contenedor `relative`.
 */
export default function LedGarland({
  perSpan = 14,
  spans = 2,
  sag = 54,
  top = 8,
  className,
}: {
  /** Bombillos por tramo de cable. */
  perSpan?: number;
  /** Tramos de cable de lado a lado. */
  spans?: number;
  /** Cuánto cae el cable en el centro de cada tramo (px). */
  sag?: number;
  /** Altura de los puntos de amarre (px). */
  top?: number;
  className?: string;
}) {
  const height = top + sag + 44;
  const total = perSpan * spans;

  const bulbs = Array.from({ length: total }, (_, i) => {
    const span = Math.floor(i / perSpan);
    const t = ((i % perSpan) + 0.5) / perSpan;
    const x = ((span + t) / spans) * 100;
    const y = top + sag * 4 * t * (1 - t);
    // Inclinación del cable (para un ancho típico de 1200 px), así el
    // bombillo queda perpendicular a él como en un alumbrado real.
    const slope = (sag * 4 * (1 - 2 * t)) / (1200 / spans);
    const angle = (Math.atan(slope) * 180) / Math.PI;
    return { i, x, y, angle };
  });

  const wire = Array.from({ length: spans }, (_, s) => {
    const x0 = (s / spans) * 1000;
    const x1 = ((s + 1) / spans) * 1000;
    return `M${x0} ${top} Q${(x0 + x1) / 2} ${top + 2 * sag} ${x1} ${top}`;
  }).join(" ");

  const onEnter = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === "mouse") play(e.currentTarget, "is-swing", 950);
  };
  const onDown = (e: PointerEvent<HTMLSpanElement>) => play(e.currentTarget, "is-pop", 1150);

  return (
    <div
      aria-hidden
      className={clsx("led-garland pointer-events-none absolute inset-x-0 top-0", className)}
      style={{ height }}
    >
      <svg
        viewBox={`0 0 1000 ${height}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d={wire}
          fill="none"
          stroke="rgba(20,30,48,0.95)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {bulbs.map((b) => (
        <span
          key={b.i}
          className={clsx(
            "led-bulb pointer-events-auto",
            b.i % 2 === 1 && "led-bulb--alt",
            // En celular, la mitad de los bombillos para que no se amontonen
            b.i % 2 === 1 && "max-sm:hidden"
          )}
          style={
            {
              left: `${b.x}%`,
              top: b.y - 2,
              "--r": `${b.angle.toFixed(1)}deg`,
              "--i": b.i,
              "--i3": b.i % 3,
              "--d": `${((b.i * 0.53) % 2.4).toFixed(2)}s`,
            } as CSSProperties
          }
          onPointerEnter={onEnter}
          onPointerDown={onDown}
        >
          <span className="led-bulb__body">
            <span className="led-bulb__glow" />
            <span className="led-bulb__cap" />
            <span className="led-bulb__glass" />
            <span className="led-bulb__spark" />
          </span>
        </span>
      ))}
    </div>
  );
}
