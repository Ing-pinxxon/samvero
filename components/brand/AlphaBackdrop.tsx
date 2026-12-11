import { clsx } from "clsx";
import type { CSSProperties } from "react";

/**
 * Líneas de luz diagonales del logo ALPHA. Va dentro de un contenedor
 * `relative overflow-hidden` (normalmente `.surface-alpha`), detrás del
 * contenido. Cada línea tiene un destello que la recorre de vez en cuando.
 *
 * - "hero": tres líneas como en la imagen de la marca (esquina superior
 *   izquierda, lateral derecho y esquina inferior derecha).
 * - "band": una sola línea, para franjas y bloques pequeños.
 */
export default function AlphaBackdrop({
  variant = "hero",
  className,
}: {
  variant?: "hero" | "band";
  className?: string;
}) {
  const blades: { left: string; top: string; flip?: boolean; delay: string }[] =
    variant === "hero"
      ? [
          { left: "6%", top: "8%", flip: true, delay: "0s" },
          { left: "92%", top: "62%", delay: "3s" },
          { left: "104%", top: "104%", delay: "6s" },
        ]
      : [{ left: "88%", top: "50%", delay: "1.5s" }];

  return (
    <div aria-hidden className={clsx("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      {blades.map((b, i) => (
        <span
          key={i}
          className={clsx("alpha-blade", b.flip && "alpha-blade--flip")}
          style={{ left: b.left, top: b.top, "--blade-delay": b.delay } as CSSProperties}
        />
      ))}
    </div>
  );
}
