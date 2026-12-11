import type { Metadata } from "next";
import { MessageCircle, MapPin, Clock, Instagram } from "lucide-react";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contáctanos por WhatsApp. Atención al cliente de ALPHA, siempre disponibles para ayudarte con envíos a todo Colombia.",
  alternates: { canonical: "/contacto" },
};

const info = [
  { icon: MapPin, title: "Ubicación", value: "Colombia — Envíos a todo el país" },
  { icon: Clock, title: "Horario", value: "Lun a Sáb · 8:00 a.m. – 6:00 p.m." },
  { icon: Instagram, title: "Instagram", value: siteConfig.social.instagram.handle },
];

export default function ContactoPage() {
  const whatsapp = buildWhatsappUrl(
    "¡Hola ALPHA! 👋 Quiero más información."
  );

  return (
    <div className="container-page py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-semibold text-ink sm:text-4xl">
          Estamos para ayudarte
        </h1>
        <p className="mt-3 text-slatebrand">
          Escríbenos por WhatsApp y te responderemos lo antes posible. Atención
          cercana y confiable, siempre contigo.
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mx-auto mt-6"
        >
          <MessageCircle className="h-5 w-5" /> Escribir por WhatsApp
        </a>
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
        {info.map(({ icon: Icon, title, value }) => {
          const isInstagram = title === "Instagram";
          const body = (
            <>
              <span className="chip-ceramic inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink/10 text-ink shadow-soft">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="text-sm text-slatebrand">{value}</p>
              </div>
            </>
          );
          const cls =
            "flex items-center gap-4 rounded-2xl border border-ink/5 bg-white p-5 shadow-card transition-shadow";
          return isInstagram ? (
            <a
              key={title}
              href={siteConfig.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cls} hover:shadow-cardHover`}
            >
              {body}
            </a>
          ) : (
            <div key={title} className={cls}>
              {body}
            </div>
          );
        })}
      </div>
    </div>
  );
}
