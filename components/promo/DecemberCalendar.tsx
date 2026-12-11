import { clsx } from "clsx";
import { Crown, Flame, PartyPopper, Sparkles, Star, Zap, type LucideIcon } from "lucide-react";
import { blackFridayDates, type Season } from "@/lib/season";

type Item = { icon: LucideIcon; title: string; when: string; detail: string; from: number; to: number };

const dayNumber = (y: number, m: number, d: number) => Math.floor(Date.UTC(y, m - 1, d) / 864e5);

/**
 * "Agenda decembrina": las fechas de la Navidad colombiana con su estado
 * (ya pasó, es hoy o cuántos días faltan), calculado con la fecha real.
 */
export default function DecemberCalendar({ season }: { season: Season }) {
  const { y, m, d } = season.today;
  const year = m === 1 ? y - 1 : y;
  const today = dayNumber(y, m, d);

  const bf = blackFridayDates(year);
  const bfDay = bf.start.getUTCDate();

  const items: Item[] = [
    { icon: Zap, title: "Black Friday", when: `${bfDay} nov – 1 dic`, detail: "La semana de descuentos más grande del año.", from: dayNumber(year, 11, bfDay), to: dayNumber(year, 11, bfDay + 4) },
    { icon: Flame, title: "Noche de velitas", when: "7 de diciembre", detail: "Faroles y velas encendidas en cada casa.", from: dayNumber(year, 12, 7), to: dayNumber(year, 12, 8) },
    { icon: Sparkles, title: "Novena de aguinaldos", when: "16 – 24 dic", detail: "Nueve noches de villancicos, natilla y buñuelos.", from: dayNumber(year, 12, 16), to: dayNumber(year, 12, 24) },
    { icon: Star, title: "Nochebuena", when: "24 de diciembre", detail: "Llega el Niño Dios con los regalos.", from: dayNumber(year, 12, 24), to: dayNumber(year, 12, 24) },
    { icon: PartyPopper, title: "Año Viejo", when: "31 de diciembre", detail: "Último día de ofertas del año.", from: dayNumber(year, 12, 31), to: dayNumber(year, 12, 31) },
    { icon: Crown, title: "Día de Reyes", when: "6 de enero", detail: "Cierra la temporada decembrina.", from: dayNumber(year + 1, 1, 6), to: dayNumber(year + 1, 1, 6) },
  ];

  return (
    <section className="container-page pt-16">
      <div className="mb-6">
        <p className="eyebrow flex items-center gap-3 text-brand">
          <span className="alpha-bars alpha-bars--ink" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          Diciembre en Colombia
        </p>
        <h2 className="mt-2 text-3xl font-bold text-navy">Agenda decembrina</h2>
        <p className="mt-1 text-slatebrand">Las fechas que hacen especial la Navidad en Colombia.</p>
      </div>
      <ol className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        {items.map((it) => {
          const state = today > it.to ? "past" : today >= it.from ? "now" : "next";
          const left = it.from - today;
          const Icon = it.icon;
          const now = state === "now";
          return (
            <li
              key={it.title}
              className={clsx(
                "relative flex flex-col gap-1 overflow-hidden rounded-2xl border p-3 sm:p-4",
                now ? "surface-alpha season-date--now border-transparent" : "border-navy/10 bg-white",
                state === "past" && "opacity-55"
              )}
            >
              <span
                className={clsx(
                  "mb-1 inline-flex h-9 w-9 items-center justify-center rounded-lg",
                  now ? "bg-white/10 text-champagne" : "bg-steel border border-navy/10 text-navy shadow-steel"
                )}
                aria-hidden
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span className={clsx("font-bold", now ? "text-white" : "text-navy")}>{it.title}</span>
              <span className={clsx("text-[11px] font-semibold uppercase tracking-[0.14em]", now ? "text-champagne" : "text-brand")}>
                {it.when}
              </span>
              <span className={clsx("hidden text-sm sm:block", now ? "text-brand-100/80" : "text-slatebrand")}>{it.detail}</span>
              <span
                className={clsx(
                  "mt-2 self-start rounded-md px-2.5 py-0.5 text-xs font-bold",
                  now && "bg-champagne text-navy",
                  state === "next" && "bg-light text-navy",
                  state === "past" && "bg-light text-slatebrand"
                )}
              >
                {now ? "¡Es hoy!" : state === "past" ? "Ya pasó" : left === 1 ? "Mañana" : `Faltan ${left} días`}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
