"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Gift } from "lucide-react";
import { clsx } from "clsx";
import ProductImage from "../ProductImage";
import AddToCartButton from "../AddToCartButton";
import { GiftBow } from "./Decor";
import { formatCop } from "@/lib/format";

export type TreeDeal = {
  id: number;
  slug: string;
  name: string;
  category: string;
  image: string | null;
  priceCop: number;
  compareAtPriceCop: number;
  discount: number;
  stock: number;
};

const LOW_STOCK = 5;

// ---- Geometría del árbol (coordenadas del SVG: 400 x 470) ----
// El árbol es el triángulo del logo de ALPHA, vestido de luces.
const W = 400;
const H = 470;
const APEX: [number, number] = [200, 78];
const BASE_Y = 420;
const HALF = 168; // media base

const halfAt = (y: number) => ((y - APEX[1]) / (BASE_Y - APEX[1])) * HALF;

type Led = { x: number; y: number };

function lerp(a: [number, number], b: [number, number], n: number): Led[] {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t };
  });
}

/** Guirnalda en diagonal que envuelve el árbol, con caída. */
function garland(y0: number, y1: number, sag: number): Led[] {
  const p0: [number, number] = [APEX[0] - halfAt(y0) + 8, y0];
  const p2: [number, number] = [APEX[0] + halfAt(y1) - 8, y1];
  const c: [number, number] = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2 + sag];
  const n = Math.max(5, Math.round((p2[0] - p0[0]) / 19));
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    const a = (1 - t) ** 2;
    const b = 2 * (1 - t) * t;
    const d = t ** 2;
    return { x: a * p0[0] + b * c[0] + d * p2[0], y: a * p0[1] + b * c[1] + d * p2[1] };
  });
}

const EDGE_LEFT = lerp([APEX[0], APEX[1] + 6], [APEX[0] - HALF, BASE_Y], 16);
const EDGE_RIGHT = lerp([APEX[0], APEX[1] + 6], [APEX[0] + HALF, BASE_Y], 16).slice(1);
const EDGE_BASE = lerp([APEX[0] - HALF + 20, BASE_Y], [APEX[0] + HALF - 20, BASE_Y], 15);
const GARLANDS = [garland(150, 185, 22), garland(222, 262, 26), garland(298, 340, 30), garland(362, 400, 28)];
const LEDS: Led[] = [...EDGE_LEFT, ...EDGE_RIGHT, ...EDGE_BASE, ...GARLANDS.flat()];
const GARLAND_PATHS = GARLANDS.map((g) => g.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" "));

// Lugares de las esferas, de arriba hacia abajo.
const SLOTS: [number, number][] = [
  [200, 168],
  [160, 238],
  [246, 232],
  [124, 312],
  [206, 306],
  [286, 318],
  [96, 382],
  [172, 378],
  [250, 384],
  [318, 380],
];
const TONES = ["red", "gold", "silver"] as const;

// Chispas que salen de la estrella al tocarla.
const SPARKLES = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  const r = 70 + (i % 3) * 18;
  return { sx: `${Math.cos(a) * r}px`, sy: `${Math.sin(a) * r}px` };
});

function starPath(cx: number, cy: number, R: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 ? r : R;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${i ? "L" : "M"}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`;
  }).join(" ") + "Z";
}

/**
 * Árbol de ofertas: el triángulo de ALPHA convertido en árbol de luces LED.
 * Cada esfera es un descuento real de la tienda; al tocarla se muestra el
 * producto al lado, listo para agregar al carrito. Mientras nadie lo toca,
 * las esferas se recorren solas. La estrella de la punta, al tocarla, gira
 * y hace destellar todo el árbol.
 */
export default function OfferTree({ deals }: { deals: TreeDeal[] }) {
  const items = deals.slice(0, SLOTS.length);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [paused, setPaused] = useState(false);
  const [wish, setWish] = useState(false);
  const wishTimer = useRef<number>();

  // Recorre las esferas solo mientras nadie interactúa (y nunca con
  // movimiento reducido).
  useEffect(() => {
    if (touched || paused || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % items.length), 3800);
    return () => window.clearInterval(id);
  }, [touched, paused, items.length]);

  useEffect(() => () => window.clearTimeout(wishTimer.current), []);

  if (items.length === 0) return null;
  const deal = items[active] ?? items[0];

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  const makeWish = () => {
    setWish(false);
    window.clearTimeout(wishTimer.current);
    // Doble frame para que la animación se reinicie aunque se toque seguido.
    requestAnimationFrame(() => requestAnimationFrame(() => setWish(true)));
    wishTimer.current = window.setTimeout(() => setWish(false), 1300);
  };

  const low = deal.stock > 0 && deal.stock <= LOW_STOCK;

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Árbol */}
      <div className={clsx("offer-tree relative mx-auto w-full max-w-[470px]", wish && "is-wish")}>
        <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="tree-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#1A4A86" />
                <stop offset="0.55" stopColor="#0A2C59" />
                <stop offset="1" stopColor="#03193D" />
              </linearGradient>
              <linearGradient id="tree-steel" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="0.35" stopColor="#AAB5C4" />
                <stop offset="0.6" stopColor="#E3E8EF" />
                <stop offset="1" stopColor="#66748A" />
              </linearGradient>
              <radialGradient id="tree-halo" cx="50%" cy="55%" r="55%">
                <stop offset="0" stopColor="#FFD43B" stopOpacity="0.28" />
                <stop offset="1" stopColor="#FFD43B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="star-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FFF6C2" />
                <stop offset="0.5" stopColor="#FFD43B" />
                <stop offset="1" stopColor="#E89B00" />
              </linearGradient>
              <filter id="led-glow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Halo de luz detrás del árbol */}
            <ellipse cx="200" cy="270" rx="200" ry="210" fill="url(#tree-halo)" />

            {/* El triángulo ALPHA: relleno azul y filo de acero */}
            <path
              d={`M${APEX[0]} ${APEX[1]} L${APEX[0] + HALF} ${BASE_Y} L${APEX[0] - HALF} ${BASE_Y} Z`}
              fill="url(#tree-fill)"
              stroke="url(#tree-steel)"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Las tres franjas del logo, como ramas de acero */}
            {[0, 1, 2].map((k) => {
              const y = 250 + k * 46;
              const x1 = APEX[0] + halfAt(y) - 10;
              const len = 70 + k * 30;
              return (
                <path
                  key={k}
                  d={`M${x1 - len} ${y} L${x1} ${y} L${x1 - 10} ${y + 12} L${x1 - len - 10} ${y + 12} Z`}
                  fill="url(#tree-steel)"
                  opacity="0.18"
                />
              );
            })}

            {/* Cables de las guirnaldas */}
            {GARLAND_PATHS.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="rgba(10,18,32,0.9)" strokeWidth="1.5" />
            ))}

            {/* Luces LED amarillas */}
            <g filter="url(#led-glow)">
              {LEDS.map((p, i) => (
                <circle
                  key={i}
                  cx={p.x.toFixed(1)}
                  cy={p.y.toFixed(1)}
                  r={i % 4 === 0 ? 4.6 : 3.8}
                  fill={i % 2 ? "#FFE27A" : "#FFD43B"}
                  className="tree-led"
                  style={{ "--i": i, "--i3": i % 3, "--d": `${((i * 0.41) % 2.4).toFixed(2)}s` } as CSSProperties}
                />
              ))}
            </g>

            {/* Regalos al pie del árbol */}
            <g>
              <rect x="92" y="404" width="66" height="50" rx="4" fill="#E5383B" />
              <rect x="120" y="404" width="10" height="50" fill="#FFD166" />
              <rect x="92" y="424" width="66" height="9" fill="#FFD166" />
              <rect x="170" y="396" width="76" height="58" rx="4" fill="#C9D1DC" />
              <rect x="203" y="396" width="10" height="58" fill="#E5383B" />
              <rect x="170" y="420" width="76" height="9" fill="#E5383B" />
              <rect x="258" y="414" width="58" height="40" rx="4" fill="#FFD166" />
              <rect x="282" y="414" width="10" height="40" fill="#0A2C59" />
              <rect x="258" y="429" width="58" height="8" fill="#0A2C59" />
            </g>
          </svg>

          {/* Estrella de la punta (se puede tocar) */}
          <button
            type="button"
            onClick={makeWish}
            aria-label="Encender la estrella del árbol"
            className="offer-tree__star absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            style={{ left: `${(APEX[0] / W) * 100}%`, top: `${(52 / H) * 100}%`, width: "17%", aspectRatio: "1" }}
          >
            <svg viewBox="0 0 80 80" className="h-full w-full overflow-visible" aria-hidden>
              <circle cx="40" cy="40" r="34" fill="#FFD43B" opacity="0.22" />
              <path
                className="offer-tree__star-shape"
                d={starPath(40, 41, 30, 13)}
                fill="url(#star-gold)"
                stroke="#FFF6C2"
                strokeWidth="1.5"
                style={{ filter: "drop-shadow(0 0 10px rgba(255,212,59,0.9))" }}
              />
            </svg>
          </button>
          {SPARKLES.map((s, i) => (
            <span
              key={i}
              aria-hidden
              className="offer-tree__sparkle"
              style={{ left: "50%", top: `${(52 / H) * 100}%`, "--sx": s.sx, "--sy": s.sy } as CSSProperties}
            />
          ))}

          {/* Esferas = ofertas reales */}
          {items.map((d, i) => {
            const [x, y] = SLOTS[i];
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => pick(i)}
                aria-pressed={i === active}
                aria-label={`Ver oferta: ${d.name}, ${d.discount}% de descuento`}
                className={clsx(
                  "offer-tree__ornament flex items-center justify-center text-[11px] sm:text-sm",
                  `offer-tree__ornament--${TONES[i % TONES.length]}`,
                  i === active && "is-active"
                )}
                style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
              >
                -{d.discount}%
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-center text-xs text-brand-200">
          Toca una esfera para ver su oferta · toca la estrella ✦
        </p>
      </div>

      {/* Oferta elegida */}
      <div className="relative mx-auto w-full max-w-md pt-6">
        <GiftBow id="tree" className="absolute left-1/2 top-0 z-10 w-28 -translate-x-1/2 -translate-y-1/3" />
        <div className="led-marquee">
          <div
            aria-live={touched ? "polite" : "off"}
            className="relative overflow-hidden rounded-[1.35rem] bg-white text-navy"
          >
            <span className="discount-badge absolute right-4 top-4 z-10 inline-flex items-center rounded-md border px-3 py-1.5 text-lg font-extrabold">
              -{deal.discount}%
            </span>
            <Link href={`/producto/${deal.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-light">
                <ProductImage
                  key={deal.id}
                  src={deal.image}
                  alt={deal.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-safe:animate-fade-in"
                />
              </div>
            </Link>
            <div className="space-y-2 p-5">
              <p className="eyebrow text-[10px] text-brand">{deal.category}</p>
              <Link href={`/producto/${deal.slug}`} className="line-clamp-2 font-semibold hover:underline">
                {deal.name}
              </Link>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-3xl font-extrabold">{formatCop(deal.priceCop)}</span>
                <span className="text-sm text-slatebrand line-through">{formatCop(deal.compareAtPriceCop)}</span>
              </div>
              <p className="savings-chip inline-flex rounded-lg bg-emerald-50 px-2.5 py-1 text-sm font-bold text-emerald-700">
                Ahorras {formatCop(deal.compareAtPriceCop - deal.priceCop)}
              </p>
              {low && <p className="text-sm font-bold text-red-600">¡Solo quedan {deal.stock}!</p>}
              <div className="grid gap-2 pt-2 sm:grid-cols-[1.4fr_1fr]">
                <AddToCartButton
                  className="whitespace-nowrap"
                  product={{
                    id: deal.id,
                    name: deal.name,
                    slug: deal.slug,
                    priceCop: deal.priceCop,
                    image: deal.image,
                    maxStock: deal.stock,
                  }}
                />
                <Link href={`/producto/${deal.slug}`} className="btn-outline whitespace-nowrap">
                  Ver regalo <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Link
          href="/ofertas"
          className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-led-300 hover:text-white"
        >
          <Gift className="h-4 w-4" /> Ver todas las ofertas navideñas <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
