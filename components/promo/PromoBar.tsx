"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { Truck, Lock, MessageCircle, Sparkles, type LucideIcon } from "lucide-react";

type Message = { text: string; icon: LucideIcon; season?: boolean };

/**
 * Barra superior de beneficios. En pantallas anchas muestra todos los
 * mensajes; en móvil los rota uno a uno. Los de temporada llevan el color de
 * la temporada (dorado sobre rojo navideño en Navidad, ámbar en Halloween).
 */
export default function PromoBar({
  seasonMessages,
  theme,
  campaignId,
}: {
  /** Mensajes de temporada (de lib/season), van primero. */
  seasonMessages: string[];
  theme: "halloween" | "navidad" | null;
  campaignId: string | null;
}) {
  const messages: Message[] = [
    ...seasonMessages.map((text) => ({ text, icon: Sparkles, season: true })),
    { text: "Envíos a todo Colombia", icon: Truck },
    { text: "Compra 100% segura", icon: Lock },
    { text: "Pide fácil por WhatsApp", icon: MessageCircle },
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % messages.length), 3500);
    return () => clearInterval(id);
  }, [messages.length]);

  const bf = campaignId === "blackfriday";
  const accent = bf
    ? "text-glow-300"
    : theme === "navidad"
      ? "text-gold"
      : theme === "halloween"
        ? "text-ember"
        : "text-white";

  const item = (m: Message) => {
    const Icon = m.icon;
    return (
      <>
        <Icon
          className={clsx("h-3.5 w-3.5 shrink-0", m.season ? accent : theme === "navidad" ? "text-gold" : "text-brand-300")}
          aria-hidden
        />
        <span className={m.season ? accent : undefined}>{m.text}</span>
      </>
    );
  };

  const current = messages[index] ?? messages[0];

  return (
    <div
      className={clsx(
        "promo-bar border-b border-white/[0.06] text-[11px] font-medium tracking-wide text-brand-200",
        bf ? "bg-black" : "bg-navy-950"
      )}
    >
      <div className="container-page flex h-9 items-center justify-center">
        {/* Móvil: un mensaje a la vez */}
        <p key={index} aria-live="off" className="flex items-center gap-2 truncate motion-safe:animate-fade-in md:hidden">
          {item(current)}
        </p>
        {/* Escritorio: todos */}
        <ul className="hidden items-center gap-8 md:flex">
          {messages.map((m) => (
            <li key={m.text} className="flex items-center gap-2 whitespace-nowrap">
              {item(m)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
