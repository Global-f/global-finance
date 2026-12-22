import { NextResponse } from "next/server";
import {
  createServerClientAuth,
  isAdminEmail,
  isSupabaseConfigured,
} from "@/lib/supabase";
import { updateStatutSchema } from "@/lib/validators";

export async function PATCH(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, message: "Supabase n'est pas configuré." },
      { status: 503 }
    );
  }

  // 1. Vérifier la session admin
  const authClient = createServerClientAuth();
  const {
    data: { user },
  } = await authClient.auth.getUser();

  if (!user || !isAdminEmail(user.email)) {
    return NextResponse.json(
      { ok: false, message: "Non autorisé." },
      { status: 401 }
    );
  }

  // 2. Parser le corps
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête invalide." },
      { status: 400 }
    );
  }

  // 3. Valider avec Zod
  const parsed = updateStatutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Données invalides." },
      { status: 422 }
    );
  }

  const { id, statut } = parsed.data;

  // 4. Mettre à jour via le client authentifié (RLS s'applique)
  const { error } = await authClient
    .from("demandes")
    .update({ statut })
    .eq("id", id);

  if (error) {
    console.error("[statut] update error:", error);
    return NextResponse.json(
      { ok: false, message: "Erreur lors de la mise à jour." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
