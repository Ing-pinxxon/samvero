"use client";

import { useEffect, useState } from "react";
import { Lightbulb } from "lucide-react";
import { clsx } from "clsx";

const MODES = [
  { id: "twinkle", label: "Titilar" },
  { id: "wave", label: "Ola" },
  { id: "chase", label: "Persecución" },
  { id: "steady", label: "Fijas" },
] as const;

type Mode = (typeof MODES)[number]["id"];
const KEY = "alpha-luces";

/**
 * Control del alumbrado navideño, como el de una instalación de luces real:
 * cada toque cambia el ritmo de TODAS las luces de la página (alumbrado,
 * árbol, marcos y tiras). Se recuerda para la próxima visita.
 */
export default function LightsControl({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>("twinkle");

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    if (MODES.some((m) => m.id === saved)) setMode(saved as Mode);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.lights = mode;
  }, [mode]);

  const current = MODES.find((m) => m.id === mode) ?? MODES[0];

  const next = () => {
    const i = MODES.findIndex((m) => m.id === mode);
    const m = MODES[(i + 1) % MODES.length].id;
    setMode(m);
    window.localStorage.setItem(KEY, m);
  };

  return (
    <button
      type="button"
      onClick={next}
      aria-label={`Cambiar el ritmo de las luces navideñas (ahora: ${current.label})`}
      className={clsx(
        "lights-control inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition",
        className
      )}
    >
      <Lightbulb className="h-4 w-4 fill-led/60 text-led" aria-hidden />
      Luces: <span className="text-white">{current.label}</span>
    </button>
  );
}
