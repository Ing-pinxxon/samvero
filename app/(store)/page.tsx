import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import CategoryCard from "@/components/CategoryCard";
import ProductGrid from "@/components/ProductGrid";
import SloganStrip from "@/components/SloganStrip";
import FlashDeals from "@/components/promo/FlashDeals";
import CategoryDeals from "@/components/promo/CategoryDeals";
import SeasonHero from "@/components/promo/SeasonHero";
import WoodBackdrop from "@/components/brand/WoodBackdrop";
import AlphaLogo from "@/components/brand/AlphaLogo";
import BlackFridayBanner from "@/components/promo/BlackFridayBanner";
import DecemberCalendar from "@/components/promo/DecemberCalendar";
import type { Metadata } from "next";
import { getCategories, getDiscountedProducts, getFeaturedProducts } from "@/lib/data";
import { getSeason } from "@/lib/season";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const season = getSeason();
  const [categories, featured, deals] = await Promise.all([
    getCategories().catch(() => []),
    getFeaturedProducts(8).catch(() => []),
    getDiscountedProducts().catch(() => []),
  ]);

  // La oferta destacada del banner: el mayor descuento real, o un destacado.
  const spotlight = deals[0] ?? (featured[0] ? { product: featured[0], discount: null } : null);

  return (
    <>
      {season.theme ? <SeasonHero season={season} spotlight={spotlight} /> : <Hero />}
      {season.campaign?.id === "blackfriday" && (
        <BlackFridayBanner campaign={season.campaign} maxDiscount={deals[0]?.discount ?? null} />
      )}
      <TrustBadges />

      {/* Avisos de ofertas (estilo Temu): solo aparecen si hay descuentos reales */}
      <FlashDeals deals={deals.slice(0, 12)} campaign={season.campaign} />
      <CategoryDeals deals={deals} theme={season.theme} />
      {season.theme === "navidad" && <DecemberCalendar season={season} />}

      {/* Categorías */}
      <section className="container-page py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <SectionEyebrow>Explora</SectionEyebrow>
            <h2 className="mt-2 text-3xl font-semibold text-ink">Categorías principales</h2>
            <p className="mt-1 text-slatebrand">
              Encuentra justo lo que buscas, organizado para ti.
            </p>
          </div>
          <Link
            href="/tienda"
            className="hidden items-center gap-1 text-sm font-semibold text-brand hover:underline sm:inline-flex"
          >
            Ver todo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section className="bg-light py-16">
        <div className="container-page">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <SectionEyebrow>Selección ALPHA</SectionEyebrow>
              <h2 className="mt-2 text-3xl font-semibold text-ink">Productos destacados</h2>
              <p className="mt-1 text-slatebrand">
                Lo más querido por nuestros clientes.
              </p>
            </div>
            <Link
              href="/tienda"
              className="hidden items-center gap-1 text-sm font-semibold text-brand hover:underline sm:inline-flex"
            >
              Ver todo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ProductGrid products={featured} />
        </div>
      </section>

      <SloganStrip theme={season.theme} />

      {/* CTA: Alpha es la primera letra, el comienzo */}
      <section className="container-page py-16">
        <div className="surface-wood relative overflow-hidden rounded-3xl px-8 py-14 text-center">
          <WoodBackdrop sconce={false} />
          {/* La placa del logo colgada sobre un estante iluminado */}
          <AlphaLogo className="mx-auto h-28 sm:h-36" sizes="210px" />
          <div aria-hidden className="wood-shelf mx-auto mt-5 w-56 sm:w-72" />
          <h2 className="mt-12 text-3xl font-semibold sm:text-4xl">
            ALPHA es el comienzo de <span className="text-honey italic">algo grande</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-100/80">
            Descubre productos que transforman tu día a día. Calidad, innovación y
            tendencia en un solo lugar.
          </p>
          <Link href="/tienda" className="btn-primary mt-8 px-6 py-3.5 text-base">
            Explorar la tienda <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}

/** Etiqueta sobre los títulos de sección: las tres franjas del logo + texto espaciado. */
function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3 text-brand">
      <span className="alpha-bars alpha-bars--ink" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      {children}
    </p>
  );
}
