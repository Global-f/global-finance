import { NextResponse } from "next/server";
import { createServerClientAuth, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(request: Request) {
  if (isSupabaseConfigured()) {
    try {
      const supabase = createServerClientAuth();
      await supabase.auth.signOut();
    } catch (err) {
      console.error("[logout] error:", err);
    }
  }
  return NextResponse.redirect(new URL("/admin/login", request.url), 303);
}
