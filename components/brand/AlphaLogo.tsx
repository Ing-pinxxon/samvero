import Image from "next/image";
import { clsx } from "clsx";
import placa from "@/public/brand/alpha-placa.jpg";

/**
 * Logo oficial de ALPHA como "placa" azul colgada en la pared de madera:
 * la imagen original de la marca (triángulo de acero y letras ALPHA sobre
 * azul profundo), con esquinas suaves, un filo crema y un halo de luz cálida
 * detrás, como un cuadro retroiluminado. La altura se controla con
 * `className` (h-*); el ancho se ajusta solo.
 */
export default function AlphaLogo({
  className,
  priority = false,
  sizes = "160px",
  glow = true,
}: {
  className?: string;
  priority?: boolean;
  /** Ancho aproximado en pantalla, para que Next sirva el tamaño justo. */
  sizes?: string;
  /** Halo cálido detrás de la placa (apágalo sobre fondos claros). */
  glow?: boolean;
}) {
  return (
    <span
      className={clsx(
        "alpha-placa relative inline-block aspect-[800/554] h-12 shrink-0 select-none overflow-hidden rounded-[10px]",
        glow && "alpha-placa--glow",
        className
      )}
    >
      <Image
        src={placa}
        alt="ALPHA"
        priority={priority}
        sizes={sizes}
        className="h-full w-full object-cover"
        draggable={false}
      />
    </span>
  );
}
