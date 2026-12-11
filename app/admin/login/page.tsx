"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Loader2 } from "lucide-react";
import AlphaLogo from "@/components/brand/AlphaLogo";
import WoodBackdrop from "@/components/brand/WoodBackdrop";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "No se pudo iniciar sesión");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Error de conexión. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="surface-wood relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <WoodBackdrop sconce={false} />
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center">
          <AlphaLogo priority className="h-28" sizes="180px" />
        </div>
        <div className="rounded-2xl bg-white p-7 shadow-2xl">
          <h1 className="text-xl font-semibold text-ink">Panel de administración</h1>
          <p className="mt-1 text-sm text-slatebrand">
            Ingresa con tus credenciales de administrador.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">
                Correo
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slatebrand" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@tutienda.co"
                  className="w-full rounded-xl border border-ink/10 bg-light py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slatebrand" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-ink/10 bg-light py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand focus:bg-white"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-brand/10 px-3 py-2 text-sm font-medium text-brand">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Ingresando...
                </>
              ) : (
                "Iniciar sesión"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
