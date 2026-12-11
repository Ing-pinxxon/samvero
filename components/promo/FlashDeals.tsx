import Link from "next/link";
import { ArrowRight, Gift, Zap } from "lucide-react";
import { clsx } from "clsx";
import ProductImage from "../ProductImage";
import Countdown from "./Countdown";
import { formatCop } from "@/lib/format";
import { primaryImage, type ProductWithRelations } from "@/lib/data";
import { LOW_STOCK_THRESHOLD, type Campaign } from "@/lib/season";

// La barra de disponibilidad se dibuja sobre esta escala: con 20 o menos
// unidades muestra cuánto queda; por encima basta con "En stock".
const STOCK_SCALE = 20;

type Deal = { product: ProductWithRelations; discount: number };

/**
 * Carrusel de ofertas al estilo Temu. Todo sale de datos reales: el descuento
 * del precio anterior cargado en el panel y el stock del inventario.
 */
export default function FlashDeals({
  deals,
  campaign,
  festive = false,
}: {
  deals: Deal[];
  campaign: Campaign | null;
  /** Navidad: panel azul con marco de luces LED que corren. */
  festive?: boolean;
}) {
  if (deals.length === 0) return null;
  const promoEndsAt = campaign?.endsAt ?? null;
  const title =
    campaign?.id === "blackfriday"
      ? "Ofertas Black Friday"
      : campaign?.id === "navidad"
        ? "Ofertas relámpago navideñas"
        : promoEndsAt
          ? "Ofertas relámpago"
          : "Ofertas del momento";

  return (
    <section className="container-page pt-12">
      <div
        className={clsx(
          "flash-deals relative p-5 sm:p-7",
          festive
            ? "led-marquee text-white [--marquee-pad:1.25rem] sm:[--marquee-pad:1.75rem]"
            : "overflow-hidden rounded-3xl border border-navy/10 bg-gradient-to-br from-light via-white to-white"
        )}
      >
        {!festive && <div aria-hidden className="alpha-rule absolute inset-x-0 top-0" />}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {festive ? (
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-xmas text-white shadow-[0_0_18px_-2px_rgba(229,56,59,0.8)] ring-1 ring-gold/60">
                <Gift className="h-5 w-5" />
              </span>
            ) : (
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-brand-100 shadow-glow">
                <Zap className="h-5 w-5 fill-current" />
              </span>
            )}
            <h2 className={clsx("text-2xl font-bold sm:text-3xl", festive ? "text-white" : "text-navy")}>
              {title}
            </h2>
            {promoEndsAt && (
              <span
                className={clsx(
                  "flex items-center gap-2 text-sm font-semibold",
                  festive ? "text-brand-100" : "text-navy/70"
                )}
              >
                Terminan en <Countdown endsAt={promoEndsAt} variant={festive ? "light" : "dark"} />
              </span>
            )}
          </div>
          <Link
            href="/ofertas"
            className={clsx(
              "inline-flex items-center gap-1 text-sm font-semibold hover:underline",
              festive ? "text-led-300" : "text-brand"
            )}
          >
            Ver todas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ul className="no-scrollbar -mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-1">
          {deals.map(({ product, discount }) => {
            const low = product.stock <= LOW_STOCK_THRESHOLD;
            const scaled = product.stock <= STOCK_SCALE;
            return (
              <li key={product.id} className="w-44 shrink-0 snap-start sm:w-52">
                <Link
                  href={`/producto/${product.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/5 bg-white shadow-card transition-shadow hover:shadow-cardHover"
                >
                  <div className="relative aspect-square overflow-hidden bg-light">
                    <ProductImage
                      src={primaryImage(product)}
                      alt={product.name}
                      fill
                      sizes="208px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="discount-badge badge-steel absolute left-2 top-2 px-2 py-1">
                      -{discount}%
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1 p-3">
                    <h3 className="line-clamp-2 text-xs font-semibold text-navy">{product.name}</h3>
                    <div className="mt-auto flex flex-wrap items-baseline gap-x-1.5">
                      <span className="text-lg font-extrabold text-navy">{formatCop(product.priceCop)}</span>
                      {product.compareAtPriceCop && (
                        <span className="text-xs text-slatebrand line-through">
                          {formatCop(product.compareAtPriceCop)}
                        </span>
                      )}
                    </div>
                    <p className={low ? "text-[11px] font-bold text-red-600" : "text-[11px] font-semibold text-slatebrand"}>
                      {low
                        ? `¡Solo quedan ${product.stock}!`
                        : scaled
                          ? `Quedan ${product.stock}`
                          : "En stock"}
                    </p>
                    {scaled && (
                      <div className="h-1.5 overflow-hidden rounded-full bg-brand-100">
                        <div
                          className={low ? "h-full rounded-full bg-red-600" : "h-full rounded-full bg-gradient-to-r from-navy to-navy-600"}
                          style={{ width: `${Math.max(8, (product.stock / STOCK_SCALE) * 100)}%` }}
                        />
                      </div>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
