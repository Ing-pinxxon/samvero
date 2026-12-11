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
          // El precio va siempre en azul ALPHA; rebajado, más grande y con insignia de acero.
          "text-navy",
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
            <span className="savings-chip rounded-lg bg-emerald-50 px-2.5 py-1 text-sm font-bold text-emerald-700">
              Ahorras {formatCop(compareAtPriceCop - priceCop)} (-{discount}%)
            </span>
          ) : (
            <span className="discount-badge badge-steel">
              -{discount}%
            </span>
          )}
        </>
      )}
    </div>
  );
}
