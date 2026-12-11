import { clsx } from "clsx";
import { formatCop, discountPercent } from "@/lib/format";

type Props = {
  priceCop: number;
  compareAtPriceCop?: number | null;
  size?: "sm" | "lg";
  className?: string;
};

export default function PriceTag({
  priceCop,
  compareAtPriceCop,
  size = "sm",
  className,
}: Props) {
  const discount = discountPercent(priceCop, compareAtPriceCop);
  const onSale = Boolean(compareAtPriceCop && discount);

  return (
    <div className={clsx("flex flex-wrap items-baseline gap-2", className)}>
      <span
        className={clsx(
          "font-bold",
          // El precio va en nogal oscuro; rebajado, más grande y con insignia de miel.
          "text-ink",
          size === "lg" ? (onSale ? "text-4xl font-extrabold" : "text-3xl") : "text-lg"
        )}
      >
        {formatCop(priceCop)}
      </span>
      {onSale && compareAtPriceCop && (
        <>
          <span
            className={clsx(
              "text-slatebrand line-through",
              size === "lg" ? "text-lg" : "text-sm"
            )}
          >
            {formatCop(compareAtPriceCop)}
          </span>
          {size === "lg" ? (
            <span className="rounded-full bg-olive/10 px-3 py-1 text-sm font-bold text-olive-600">
              Ahorras {formatCop(compareAtPriceCop - priceCop)} (-{discount}%)
            </span>
          ) : (
            <span className="badge-honey">
              -{discount}%
            </span>
          )}
        </>
      )}
    </div>
  );
}
