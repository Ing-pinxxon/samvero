import Link from "next/link";
import { ArrowRight, Truck, ShieldCheck } from "lucide-react";
import { clsx } from "clsx";
import ProductImage from "../ProductImage";
import WoodBackdrop from "../brand/WoodBackdrop";
import Countdown from "./Countdown";
import { MoonHalo, StarGlint, StringLights } from "./SeasonDecor";
import { formatCop } from "@/lib/format";
import { primaryImage, type ProductWithRelations } from "@/lib/data";
import { LOW_STOCK_THRESHOLD, type Season } from "@/lib/season";

export type HeroSpotlight = { product: ProductWithRelations; discount: number | null } | null;

/** Frase del día para las fechas decembrinas (velitas, novena, Navidad...). */
function momentLabel(season: Season): string | null {
  const m = season.moment;
  if (!m) return null;
  switch (m.kind) {
    case "velitas":
      return "Hoy es la noche de velitas";
    case "novena":
      return m.day === 9 ? "Nochebuena · último día de novena" : `Novena de aguinaldos · día ${m.day} de 9`;
    case "navidad":
      return "¡Feliz Navidad de parte de ALPHA!";
    case "anoviejo":
      return "Último día de ofertas del año";
    case "anonuevo":
      return null;
  }
}

/**
 * Portada de temporada (Halloween, Navidad y Black Friday) con el lenguaje de
 * ALPHA: pared de madera, luz cálida y un detalle de temporada (luna en
 * Halloween, alumbrado y estrella en Navidad). Al lado, la oferta real más
 * rebajada de la tienda, sobre un estante iluminado.
 */
export default function SeasonHero({
  season,
  spotlight,
}: {
  season: Season;
  spotlight: HeroSpotlight;
}) {
  const { campaign, moment, theme } = season;
  const halloween = theme === "halloween";
  const isBf = campaign?.id === "blackfriday";
  const newYear = moment?.kind === "anonuevo" ? moment.year : null;
  const pill = halloween ? null : momentLabel(season);

  const eyebrow = halloween
    ? "Temporada de Halloween"
    : isBf
      ? "Black Friday + Navidad"
      : newYear
        ? `Feliz ${newYear}`
        : "Navidad ALPHA";

  const title = halloween ? (
    <>
      Precios de <span className="text-honey season-word italic">miedo</span>
    </>
  ) : newYear ? (
    <>
      Feliz <span className="text-honey season-word italic">Año Nuevo</span>
    </>
  ) : (
    <>
      Alumbra tu <span className="text-honey season-word italic">Navidad</span>
    </>
  );

  const text = halloween
    ? "Tecnología, hogar e iluminación con descuentos de temporada y envíos a todo Colombia. Solo hasta el 31 de octubre."
    : newYear
      ? "Gracias por alumbrar la Navidad con nosotros. Arranca el año con tecnología, hogar e iluminación y envíos a todo Colombia."
      : isBf
        ? `Black Friday hasta el ${campaign?.endsLabel} y regalos de tecnología, hogar e iluminación con envíos a todo Colombia.`
        : "Regalos de tecnología, hogar e iluminación con precios de diciembre y envíos a todo Colombia. Ofertas hasta el 31 de diciembre.";

  const countdownLabel = halloween
    ? "Las ofertas de Halloween terminan en"
    : isBf
      ? "El Black Friday termina en"
      : "Las ofertas navideñas terminan en";

  const cta = halloween
    ? "Ver ofertas de Halloween"
    : isBf
      ? "Ver ofertas Black Friday"
      : campaign
        ? "Ver ofertas navideñas"
        : "Ver ofertas";

  return (
    <section
      className={clsx(
        "season-hero surface-wood relative overflow-hidden",
        halloween ? "season-hero--halloween" : "season-hero--navidad"
      )}
    >
      <WoodBackdrop sconce={false} />
      {/* Alumbrado colgado de lado a lado: cálido en Navidad, naranja y morado en Halloween */}
      <StringLights className="absolute inset-x-0 top-0 -z-10 h-24 w-full sm:h-32" />
      {halloween && (
        <MoonHalo className="absolute -right-24 top-6 -z-10 h-72 w-72 lg:left-[41%] lg:right-auto lg:-top-4 lg:h-80 lg:w-80" />
      )}

      <div className="container-page relative grid items-center gap-12 pb-20 pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-28">
        {!halloween && (
          // Estrella en el espacio libre entre el título y la oferta destacada
          <StarGlint className="absolute -z-10 hidden h-40 w-40 lg:block lg:left-[47%] lg:top-[2%]" />
        )}
        <div className="animate-fade-in">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow flex items-center gap-3 text-brand-200">
              <span className="season-dot" aria-hidden />
              {eyebrow}
            </p>
            {pill && (
              <span className="rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 text-xs font-medium text-champagne">
                {pill}
              </span>
            )}
          </div>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-5 max-w-lg text-lg text-brand-100/80">{text}</p>

          {campaign && (
            <div className="mt-8">
              <p className="eyebrow mb-3 text-[10px] text-brand-300">{countdownLabel}</p>
              <Countdown endsAt={campaign.endsAt} variant="glow" />
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/ofertas" className="btn-primary px-6 py-3.5 text-base">
              {cta} <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/tienda" className="btn-ghost px-6 py-3.5 text-base">
              {halloween ? "Ver la tienda" : "Buscar regalos"}
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap gap-6 text-sm text-brand-200">
            <span className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-brand-100" /> Envíos a todo Colombia
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-brand-100" /> Compra 100% segura
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <Spotlight spotlight={spotlight} label={spotlightLabel(season, spotlight)} />
          <div aria-hidden className="wood-shelf mx-auto mt-8 w-[92%]" />
        </div>
      </div>
    </section>
  );
}

function spotlightLabel(season: Season, spotlight: HeroSpotlight): string {
  const { campaign, theme } = season;
  if (campaign?.id === "blackfriday") return "La mejor oferta del Black Friday";
  if (!campaign) return "Destacado de la tienda";
  if (theme === "halloween") return spotlight?.discount ? "La oferta más rebajada" : "Destacado de Halloween";
  return spotlight?.discount ? "El regalo más rebajado" : "Destacado de Navidad";
}

function Spotlight({ spotlight, label }: { spotlight: HeroSpotlight; label: string }) {
  if (!spotlight) {
    return (
      <div className="frame-warm relative aspect-[4/3]">
        <ProductImage
          src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1000&q=80"
          alt="Productos ALPHA"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover"
        />
      </div>
    );
  }

  const { product, discount } = spotlight;
  const low = product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD;

  return (
    <Link
      href={`/producto/${product.slug}`}
      className="frame-warm group relative block bg-white text-ink"
    >
      <span className="absolute left-4 top-4 z-10 rounded-full bg-ink-950/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-100 shadow backdrop-blur">
        {label}
      </span>
      {discount && (
        <span className="badge-honey absolute right-4 top-4 z-10 px-3 py-1.5 text-lg">-{discount}%</span>
      )}
      <div className="relative aspect-[4/3] overflow-hidden bg-light">
        <ProductImage
          src={primaryImage(product)}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div aria-hidden className="led-strip" />
      <div className="space-y-2 p-5">
        <p className="line-clamp-2 font-semibold">{product.name}</p>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-3xl font-extrabold text-ink">{formatCop(product.priceCop)}</span>
          {discount && product.compareAtPriceCop && (
            <span className="text-sm text-slatebrand line-through">{formatCop(product.compareAtPriceCop)}</span>
          )}
        </div>
        <div className="flex items-center justify-between gap-3">
          {low ? (
            <span className="text-sm font-bold text-red-600">¡Solo quedan {product.stock}!</span>
          ) : (
            <span className="text-sm text-slatebrand">Envío a todo Colombia</span>
          )}
          <span className="btn-primary px-4 py-2 text-sm">
            Lo quiero <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
