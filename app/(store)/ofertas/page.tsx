import type { Metadata } from "next";
import { Gift, Tag } from "lucide-react";
import ProductGrid from "@/components/ProductGrid";
import { getProducts } from "@/lib/data";
import { getSeason } from "@/lib/season";
import { discountPercent } from "@/lib/format";
import Countdown from "@/components/promo/Countdown";
import AlphaBackdrop from "@/components/brand/AlphaBackdrop";
import LedGarland from "@/components/navidad/LedGarland";
import LightsControl from "@/components/navidad/LightsControl";
import { Snowfall } from "@/components/navidad/Decor";

export const metadata: Metadata = {
  title: "Ofertas y descuentos",
  description:
    "Aprovecha los mejores descuentos en ALPHA. Ofertas especiales en tecnología, hogar e iluminación con envíos a todo Colombia.",
  alternates: { canonical: "/ofertas" },
};

export const dynamic = "force-dynamic";

export default async function OfertasPage() {
  const season = getSeason();
  const products = await getProducts({ onlyOffers: true, sort: "recientes" }).catch(
    () => []
  );

  // Navidad: cabecera azul con alumbrado LED, nieve y el mayor descuento.
  if (season.theme === "navidad") {
    const best = products.reduce((max, p) => Math.max(max, discountPercent(p.priceCop, p.compareAtPriceCop) ?? 0), 0);
    return (
      <div className="container-page py-10">
        <section className="surface-alpha relative mb-10 overflow-hidden rounded-3xl px-6 pb-10 pt-28 text-white sm:px-10">
          <AlphaBackdrop variant="band" />
          <Snowfall className="-z-10" />
          <LedGarland perSpan={10} spans={2} sag={40} />
          <div className="relative flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow flex items-center gap-3 text-led-300">
                  <Gift className="h-4 w-4" /> Navidad ALPHA
                </p>
                <LightsControl />
              </div>
              <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
                Ofertas de <span className="text-led">Navidad</span>
              </h1>
              <p className="mt-2 text-lg text-brand-100/85">
                {best > 0 ? (
                  <>
                    Hasta <strong className="font-extrabold text-white">-{best}%</strong> en regalos de tecnología, hogar e
                    iluminación.
                  </>
                ) : (
                  "Regalos de tecnología, hogar e iluminación a precio de diciembre."
                )}{" "}
                {season.campaign && `Hasta el ${season.campaign.endsLabel}.`}
              </p>
            </div>
            {season.campaign && (
              <div>
                <p className="eyebrow mb-3 text-[10px] text-brand-300">Terminan en</p>
                <Countdown endsAt={season.campaign.endsAt} variant="glow" />
              </div>
            )}
          </div>
        </section>
        <ProductGrid products={products} />
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-brand-100 shadow-glow">
            <Tag className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-3xl font-bold text-navy">
              {season.campaign ? `Ofertas de ${season.campaign.name}` : "Ofertas"}
            </h1>
            <p className="text-slatebrand">
              {season.campaign
                ? `Precios especiales hasta el ${season.campaign.endsLabel}.`
                : "Descuentos especiales por tiempo limitado."}
            </p>
          </div>
        </div>
        {season.campaign && (
          <div className="flex items-center gap-2 text-sm font-semibold text-navy/70">
            Terminan en <Countdown endsAt={season.campaign.endsAt} variant="dark" />
          </div>
        )}
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
