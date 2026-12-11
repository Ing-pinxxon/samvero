import { clsx } from "clsx";

/**
 * Iluminación de la pared de madera de ALPHA, como en una sala con listones:
 * luz LED desde el techo, un aplique vertical y el borde bañado de luz.
 * Va dentro de un contenedor `relative overflow-hidden` con `.surface-wood`,
 * detrás del contenido.
 *
 * - "hero": luz del techo, aplique de pared (solo en pantallas grandes) y
 *   bordes iluminados.
 * - "band": solo la luz del techo, para franjas y bloques pequeños.
 */
export default function WoodBackdrop({
  variant = "hero",
  sconce = "51.5%",
  className,
}: {
  variant?: "hero" | "band";
  /** Posición horizontal del aplique de pared en la portada, o `false` para no ponerlo. */
  sconce?: string | false;
  className?: string;
}) {
  return (
    <div aria-hidden className={clsx("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <span className="led-cove" />
      {variant === "hero" && (
        <>
          {sconce && (
            <span className="led-sconce hidden lg:block" style={{ left: sconce, top: "16%", height: "46%" }} />
          )}
          <span className="led-edge left-0 opacity-70" />
          <span className="led-edge right-0 opacity-70" />
        </>
      )}
    </div>
  );
}
