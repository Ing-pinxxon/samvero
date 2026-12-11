"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";
import Countdown, { useCountdown } from "./Countdown";
import type { Campaign } from "@/lib/season";

/** Punto de luz con el color de cada campaña. */
const ACCENT: Record<Campaign["id"], string> = {
  halloween: "bg-ember shadow-[0_0_10px_2px_rgba(242,165,65,0.7)]",
  navidad: "bg-champagne shadow-[0_0_10px_2px_rgba(235,217,168,0.7)]",
  blackfriday: "bg-glow-300 shadow-[0_0_10px_2px_rgba(122,176,240,0.8)]",
};

/** Cinta bajo el menú: "Las ofertas de {campaña} terminan en…". Desaparece al llegar a cero. */
export default function CountdownRibbon({ campaign }: { campaign: Campaign }) {
  const parts = useCountdown(campaign.endsAt);
  if (parts === null) return null;
  const bf = campaign.id === "blackfriday";

  return (
    <div
      className={clsx(
        "countdown-ribbon relative overflow-hidden border-b border-white/[0.06] text-white",
        bf ? "bg-black" : "bg-gradient-to-r from-navy-950 via-navy-800 to-navy-950"
      )}
    >
      <div className="container-page flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-2.5 sm:justify-between">
        <p className="flex items-center gap-2.5 text-sm font-semibold">
          <span aria-hidden className={clsx("h-1.5 w-1.5 rounded-full", ACCENT[campaign.id])} />
          <span className={bf ? "eyebrow text-[11px] text-white" : undefined}>
            {bf ? "El Black Friday termina en" : `Las ofertas de ${campaign.name} terminan en`}
          </span>
        </p>
        <div className="flex items-center gap-4">
          <Countdown endsAt={campaign.endsAt} variant="light" />
          <Link href="/ofertas" className="btn-primary hidden px-3 py-2 text-xs sm:inline-flex">
            Ver ofertas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
