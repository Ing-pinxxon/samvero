import Link from "next/link";
import { Instagram, MapPin, MessageCircle } from "lucide-react";
import AlphaLogo from "./brand/AlphaLogo";
import AlphaBackdrop from "./brand/AlphaBackdrop";
import SelloPinzon from "./SelloPinzon";
import { siteConfig } from "@/lib/seo";
import { buildWhatsappUrl } from "@/lib/whatsapp";

type FooterCategory = { name: string; slug: string };

const socials = [
  { icon: Instagram, href: siteConfig.social.instagram.url, label: `Instagram ${siteConfig.social.instagram.handle}` },
];

/** Luz de la temporada en la línea superior del pie. */
const SEASON_RULE = {
  halloween: "from-transparent via-ember/80 to-transparent",
  navidad: "from-transparent via-champagne/80 to-transparent",
};

export default function Footer({
  categories,
  theme = null,
}: {
  categories: FooterCategory[];
  theme?: "halloween" | "navidad" | null;
}) {
  const whatsappUrl = buildWhatsappUrl("¡Hola ALPHA! 👋 Quiero más información.");

  return (
    <footer className="surface-alpha relative mt-20 overflow-hidden">
      <AlphaBackdrop variant="band" />
      {theme ? (
        <div aria-hidden className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${SEASON_RULE[theme]}`} />
      ) : (
        <div aria-hidden className="alpha-rule absolute inset-x-0 top-0" />
      )}

      <div className="container-page relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <AlphaLogo className="h-24" sizes="150px" />
          <p className="mt-5 max-w-xs text-sm text-brand-200">
            Todo lo que necesitas, en un solo lugar. Tecnología · Hogar · Innovación.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white transition hover:border-brand-200/50 hover:shadow-glow"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-4 text-[11px] text-white">Categorías</h3>
          <ul className="space-y-2 text-sm text-brand-200">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/categoria/${c.slug}`} className="transition-colors hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4 text-[11px] text-white">Tienda</h3>
          <ul className="space-y-2 text-sm text-brand-200">
            <li>
              <Link href="/tienda" className="transition-colors hover:text-white">
                Todos los productos
              </Link>
            </li>
            <li>
              <Link href="/ofertas" className="transition-colors hover:text-white">
                Ofertas
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="transition-colors hover:text-white">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4 text-[11px] text-white">Contacto</h3>
          <ul className="space-y-3 text-sm text-brand-200">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-100" /> Colombia
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-brand-100" /> Escríbenos por WhatsApp
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Instagram className="h-4 w-4 text-brand-100" /> {siteConfig.social.instagram.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/[0.08]">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-brand-300 sm:flex-row">
          <p>© {new Date().getFullYear()} ALPHA. Todos los derechos reservados.</p>
          <SelloPinzon site="alpha" className="[--sello-color:#fff] [--sello-color-hover:#C9D1DC]" />
        </div>
      </div>
    </footer>
  );
}
