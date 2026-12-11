"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { clsx } from "clsx";
import AlphaLogo from "./brand/AlphaLogo";
import SearchBox from "./SearchBox";
import { useCart, selectCount } from "@/lib/cart-store";

type NavCategory = { name: string; slug: string };

const links = [
  { href: "/", label: "Inicio" },
  { href: "/tienda", label: "Tienda" },
  { href: "/ofertas", label: "Ofertas" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar({ categories }: { categories: NavCategory[] }) {
  const pathname = usePathname();
  const openCart = useCart((s) => s.openCart);
  const count = useCart(selectCount);
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header className="site-header surface-wood surface-wood--deep sticky top-0 z-40 text-white">
      <div className="container-page">
        <div className="flex h-[4.5rem] items-center gap-4 lg:h-24">
          <Link href="/" aria-label="ALPHA inicio" className="site-logo relative shrink-0">
            <AlphaLogo priority className="h-12 lg:h-[4.25rem]" sizes="(max-width: 1024px) 70px, 100px" />
          </Link>

          {/* Buscador (desktop) */}
          <SearchBox tone="dark" className="ml-4 hidden flex-1 md:block" />

          {/* Links (desktop) */}
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={clsx(
                    "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active ? "text-white" : "text-brand-200 hover:text-white"
                  )}
                >
                  {l.label}
                  {active && (
                    <span aria-hidden className="led-strip absolute inset-x-3 -bottom-0.5" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Carrito */}
          <button
            type="button"
            onClick={openCart}
            aria-label="Abrir carrito"
            className="relative ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 bg-white/[0.06] text-cream transition-colors hover:border-glow-300/60 hover:bg-white/10 lg:ml-0"
          >
            <ShoppingCart className="h-5 w-5" />
            {mounted && count > 0 && (
              <span className="badge-honey absolute -right-1.5 -top-1.5 h-5 min-w-5 justify-center px-1 text-[11px]">
                {count}
              </span>
            )}
          </button>

          {/* Toggle móvil */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menú"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 bg-white/[0.06] text-cream lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Categorías (desktop, segunda fila) */}
        <nav className="hidden items-center gap-7 border-t border-white/[0.07] py-2.5 lg:flex">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/categoria/${c.slug}`}
              className={clsx(
                "text-[13px] font-medium tracking-wide transition-colors",
                pathname === `/categoria/${c.slug}` ? "text-white" : "text-brand-300 hover:text-white"
              )}
            >
              {c.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Tira LED cálida bajo el menú, como la luz de un estante */}
      <div aria-hidden className="led-strip" />

      {/* Menú móvil */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-ink-950/95 lg:hidden">
          <div className="container-page space-y-4 py-4">
            <SearchBox
              tone="dark"
              placeholder="Buscar productos..."
              onNavigate={() => setMobileOpen(false)}
            />
            <div className="flex flex-col">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={clsx(
                    "rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-white/[0.06]",
                    pathname === l.href ? "text-white" : "text-brand-200"
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div>
              <p className="eyebrow px-2 text-[10px] text-brand-400">Categorías</p>
              <div className="mt-1 flex flex-col">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/categoria/${c.slug}`}
                    className="rounded-lg px-2 py-2.5 text-sm text-brand-200 hover:bg-white/[0.06] hover:text-white"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
