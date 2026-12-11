import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductWithRelations } from "@/lib/data";

const LABEL = { halloween: "Halloween", navidad: "Navidad", none: "Ofertas" };

type Deal = { product: ProductWithRelations; discount: number };

/**
 * Carteles "Hasta -X% en {categoría}". El porcentaje es el mayor descuento
 * real de los productos de esa categoría, así que nunca promete de más.
 */
export default function CategoryDeals({
  deals,
  theme = null,
}: {
  deals: Deal[];
  theme?: "halloween" | "navidad" | null;
}) {
  const t = theme ?? "none";
  const best = new Map<string, { name: string; slug: string; discount: number; count: number }>();
  for (const { product, discount } of deals) {
    const c = product.category;
    const current = best.get(c.slug);
    if (current) {
      current.count++;
      current.discount = Math.max(current.discount, discount);
    } else {
      best.set(c.slug, { name: c.name.trim(), slug: c.slug, discount, count: 1 });
    }
  }
  const banners = [...best.values()].sort((a, b) => b.discount - a.discount).slice(0, 4);
  if (banners.length === 0) return null;

  return (
    <section className="category-deals container-page pt-8">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {banners.map((b) => (
          <li key={b.slug}>
            <Link
              href={`/categoria/${b.slug}`}
              className="surface-alpha group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-cardHover"
            >
              {/* Línea de luz diagonal en la esquina, como en el logo */}
              <span aria-hidden className="alpha-blade !w-[420px]" style={{ left: "100%", top: "0%" }} />
              <span className="eyebrow flex items-center gap-2 text-[10px] text-brand-200">
                {theme && <span className="season-dot" aria-hidden />}
                {LABEL[t]}
              </span>
              <span className="mt-3 text-2xl font-extrabold leading-tight">
                Hasta <span className={theme === "navidad" ? "text-led" : "text-steel"}>-{b.discount}%</span>
                <span className="block text-base font-semibold text-brand-100">en {b.name}</span>
              </span>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-200 group-hover:text-white">
                {b.count} {b.count === 1 ? "producto" : "productos"} en oferta
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
