import { NextResponse } from "next/server";
import {
  createServerClientAuth,
  isAdminEmail,
  isSupabaseConfigured,
} from "@/lib/supabase";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, message: "Supabase n'est pas configuré." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête invalide." },
      { status: 400 }
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Identifiants invalides." },
      { status: 422 }
    );
  }

  const { email, password } = parsed.data;

  try {
    const supabase = createServerClientAuth();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.session) {
      return NextResponse.json(
        { ok: false, message: "Identifiants invalides." },
        { status: 401 }
      );
    }

    // Seul l'administrateur déclaré dans ADMIN_EMAIL peut accéder au tableau de bord.
    if (!isAdminEmail(data.user?.email)) {
      await supabase.auth.signOut();
      return NextResponse.json(
        { ok: false, message: "Accès refusé." },
        { status: 403 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[auth] error:", err);
    return NextResponse.json(
      { ok: false, message: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}
