import { redirect } from "next/navigation";
import Link from "next/link";
import {
  createServerClient,
  createServerClientAuth,
  isAdminEmail,
  isSupabaseConfigured,
} from "@/lib/supabase";
import AdminDashboard from "@/components/AdminDashboard";
import Logo from "@/components/Logo";
import type { Demande } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // 1. Vérifier la configuration Supabase
  if (!isSupabaseConfigured()) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold">Configuration requise</h1>
        <p className="mt-4 text-white/70">
          Supabase n&apos;est pas encore configuré. Ajoutez les variables
          <code className="mx-1 rounded bg-nuit-900 px-1.5 py-0.5 text-or">NEXT_PUBLIC_SUPABASE_URL</code>,
          <code className="mx-1 rounded bg-nuit-900 px-1.5 py-0.5 text-or">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
          et
          <code className="mx-1 rounded bg-nuit-900 px-1.5 py-0.5 text-or">SUPABASE_SERVICE_ROLE_KEY</code>
          dans votre fichier <code className="text-or">.env.local</code>.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-ghost">← Retour à l&apos;accueil</Link>
        </div>
      </div>
    );
  }

  // 2. Vérifier la session utilisateur ET que c'est bien l'administrateur
  const authClient = createServerClientAuth();
  const {
    data: { user },
  } = await authClient.auth.getUser();

  if (!user || !isAdminEmail(user.email)) {
    redirect("/admin/login");
  }

  // 3. Charger les demandes (service_role : lecture admin)
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("demandes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[admin] fetch error:", error);
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-red-300">
          Erreur de chargement
        </h1>
        <p className="mt-4 text-white/70">
          Impossible de charger les demandes pour le moment.
        </p>
      </div>
    );
  }

  const demandes = (data ?? []) as Demande[];

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex items-center gap-4">
          <Logo />
          <span className="rounded-full border border-or/40 bg-or/10 px-3 py-1 text-xs font-medium text-or">
            Admin
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-white/60">{user.email}</span>
          <form action="/api/admin/logout" method="post">
            <button type="submit" className="btn-ghost text-xs">
              Se déconnecter
            </button>
          </form>
        </div>
      </header>

      <div className="mt-8">
        <AdminDashboard initialDemandes={demandes} />
      </div>
    </div>
  );
}
