import { NextResponse } from "next/server";
import { Resend } from "resend";
import { demandeSchema } from "@/lib/validators";
import { createServerClient, isSupabaseConfigured } from "@/lib/supabase";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  // 1. Vérifier la configuration
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Le service n'est pas encore configuré. Merci de contacter l'administrateur.",
      },
      { status: 503 }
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

  // 3. Honeypot : si le champ caché est rempli, c'est un bot.
  //    On simule un succès pour ne pas alerter le bot.
  if (
    typeof body === "object" &&
    body !== null &&
    typeof (body as { site_web?: unknown }).site_web === "string" &&
    (body as { site_web: string }).site_web.length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  // 4. Valider les données avec Zod
  const parsed = demandeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Certains champs sont invalides.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // 5. Insérer dans Supabase
  try {
    const supabase = createServerClient();
    const { error } = await supabase.from("demandes").insert({
      nom: data.nom,
      email: data.email,
      whatsapp: data.whatsapp,
      pays: data.pays,
      ville: data.ville,
      categorie: data.categorie,
      montant: data.montant || null,
      description: data.description,
      statut: "nouveau",
    });

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { ok: false, message: "Erreur lors de l'enregistrement." },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("Unexpected error:", err);
    return NextResponse.json(
      { ok: false, message: "Erreur interne du serveur." },
      { status: 500 }
    );
  }

  // 6. Notification e-mail à l'administrateur.
  //    Si elle échoue, la demande reste enregistrée : le visiteur n'est pas bloqué.
  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;

  if (apiKey && adminEmail) {
    try {
      const resend = new Resend(apiKey);
      const result = await resend.emails.send({
        from: "GLOBAL FINANCE <onboarding@resend.dev>",
        to: adminEmail,
        subject: `Nouvelle demande — ${data.categorie}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8fafc;">
            <div style="background: #0B1F3A; padding: 24px; border-radius: 12px 12px 0 0;">
              <h1 style="color: #C9A227; margin: 0; font-size: 22px;">GLOBAL FINANCE</h1>
              <p style="color: #ffffff; margin: 6px 0 0 0; font-size: 14px;">Nouvelle demande reçue</p>
            </div>
            <div style="background: #ffffff; padding: 24px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0;">
              <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #0f172a;">
                <tr><td style="padding: 8px 0; color: #64748b; width: 130px;">Nom</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(data.nom)}</td></tr>
                <tr><td style="padding: 8px 0; color: #64748b;">E-mail</td><td style="padding: 8px 0;">${escapeHtml(data.email)}</td></tr>
                <tr><td style="padding: 8px 0; color: #64748b;">WhatsApp</td><td style="padding: 8px 0;">${escapeHtml(data.whatsapp)}</td></tr>
                <tr><td style="padding: 8px 0; color: #64748b;">Catégorie</td><td style="padding: 8px 0;">${escapeHtml(data.categorie)}</td></tr>
                <tr><td style="padding: 8px 0; color: #64748b;">Localisation</td><td style="padding: 8px 0;">${escapeHtml(data.ville)}, ${escapeHtml(data.pays)}</td></tr>
              </table>
              <p style="margin: 24px 0 0 0; font-size: 13px; color: #64748b;">
                Consultez le tableau de bord pour voir la demande complète.
              </p>
            </div>
          </div>
        `,
      });

      if (result.error) {
        console.error("[email] Resend error:", result.error);
      }
    } catch (err) {
      console.error("[email] Unexpected error:", err);
    }
  } else {
    console.warn("[email] RESEND_API_KEY ou ADMIN_EMAIL manquant : notification ignorée.");
  }

  return NextResponse.json({ ok: true });
}
