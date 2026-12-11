const slogans = [
  "Todo lo que necesitas, en un solo lugar.",
  "De todo, para todos, en un solo clic.",
  "Tecnología y hogar que transforman tu vida.",
  "Lo que necesitas, cuando lo necesitas.",
];

const halloweenSlogans = [
  "Precios de miedo en tecnología y hogar.",
  "Ofertas de Halloween hasta el 31 de octubre.",
  "Todo lo que necesitas, en un solo lugar.",
  "¿Dulce o truco? Mejor una oferta.",
];

const navidadSlogans = [
  "Alumbra tu diciembre con ALPHA.",
  "Llegó diciembre con su alegría.",
  "Lo que el Niño Dios trae este año, a precio de diciembre.",
  "Regalos para toda la familia, en un solo lugar.",
  "Ofertas navideñas hasta el 31 de diciembre.",
];

const ITEMS = { halloween: halloweenSlogans, navidad: navidadSlogans };

/** Separador: las tres franjas inclinadas del logo, en miel. */
function Bars() {
  return (
    <span className="alpha-bars" aria-hidden>
      <i />
      <i />
      <i />
    </span>
  );
}

export default function SloganStrip({ theme = null }: { theme?: "halloween" | "navidad" | null }) {
  const items = theme ? ITEMS[theme] : slogans;
  return (
    <section className="slogan-strip surface-wood surface-wood--deep relative overflow-hidden py-5 text-white">
      <div aria-hidden className="led-strip absolute inset-x-0 top-0" />
      <div className="flex gap-12 overflow-hidden">
        <div className="flex shrink-0 animate-[marquee_34s_linear_infinite] items-center gap-12 motion-reduce:animate-none">
          {[...items, ...items].map((s, i) => (
            <span
              key={i}
              className="font-display flex shrink-0 items-center gap-12 text-base italic tracking-wide text-brand-100"
            >
              {s}
              <Bars />
            </span>
          ))}
        </div>
      </div>
      <div aria-hidden className="led-strip absolute inset-x-0 bottom-0" />
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
