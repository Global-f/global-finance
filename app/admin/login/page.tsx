"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Logo from "@/components/Logo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const json = await res.json().catch(() => ({ ok: false }));

      if (!res.ok || !json.ok) {
        setError(json.message ?? "Identifiants invalides.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Impossible de joindre le serveur.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-block">
            <Logo size={44} />
          </div>
          <h1 className="mt-6 font-serif text-2xl font-semibold">Espace administrateur</h1>
          <p className="mt-2 text-sm text-white/60">
            Connectez-vous pour accéder au tableau de bord.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-nuit-900/60 p-8"
        >
          <div>
            <label htmlFor="email" className="label-base">Adresse e-mail</label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-base"
              placeholder="admin@exemple.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="label-base">Mot de passe</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-base"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/50 bg-red-500/15 p-3 text-sm text-red-200"
            >
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-or w-full">
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/50">
          <Link href="/" className="hover:text-or">← Retour au site</Link>
        </p>
      </div>
    </div>
  );
}
