import AlphaBackdrop from "../brand/AlphaBackdrop";
import LedGarland from "./LedGarland";
import OfferTree, { type TreeDeal } from "./OfferTree";
import { Snowfall } from "./Decor";
import { primaryImage, type ProductWithRelations } from "@/lib/data";

/**
 * Sección navideña del inicio: el árbol de ofertas ALPHA sobre el azul de la
 * marca, con nieve y un alumbrado LED arriba. Solo con descuentos reales.
 */
export default function OfferTreeSection({
  deals,
}: {
  deals: { product: ProductWithRelations; discount: number }[];
}) {
  const items: TreeDeal[] = deals
    .filter(({ product }) => product.compareAtPriceCop)
    .slice(0, 10)
    .map(({ product, discount }) => ({
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category.name,
      image: primaryImage(product),
      priceCop: product.priceCop,
      compareAtPriceCop: product.compareAtPriceCop as number,
      discount,
      stock: product.stock,
    }));
  if (items.length === 0) return null;
  const best = items[0].discount;

  return (
    <section className="offer-tree-section surface-alpha relative mt-12 overflow-hidden pb-16 pt-28 text-white">
      <AlphaBackdrop variant="band" />
      <Snowfall className="-z-10" />
      <LedGarland perSpan={12} spans={3} sag={40} />
      <div className="container-page relative">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow flex items-center justify-center gap-3 text-led-300">
            <span className="season-dot" aria-hidden /> Árbol de ofertas ALPHA
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
            Toca una esfera y descubre <span className="text-led">tu regalo</span>
          </h2>
          <p className="mt-3 text-brand-100/80">
            Cada esfera es un descuento real de la tienda: hasta{" "}
            <strong className="font-extrabold text-white">-{best}%</strong> en regalos de Navidad.
          </p>
        </div>
        <OfferTree deals={items} />
      </div>
    </section>
  );
}
