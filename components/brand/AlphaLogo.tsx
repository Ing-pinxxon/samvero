import Image from "next/image";
import { clsx } from "clsx";
import logo from "@/public/brand/alpha-logo.png";

/**
 * Logo oficial de ALPHA: la imagen metálica original (triángulo de acero +
 * letras ALPHA), con el fondo azul retirado para que se apoye sobre cualquier
 * superficie de la marca. La altura se controla con `className` (h-*).
 */
export default function AlphaLogo({
  className,
  priority = false,
  sizes = "160px",
}: {
  className?: string;
  priority?: boolean;
  /** Ancho aproximado en pantalla, para que Next sirva el tamaño justo. */
  sizes?: string;
}) {
  return (
    <Image
      src={logo}
      alt="ALPHA"
      priority={priority}
      sizes={sizes}
      className={clsx("h-12 w-auto select-none", className)}
      draggable={false}
    />
  );
}
