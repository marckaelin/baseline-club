import { NextResponse } from "next/server";

import { hasSupabasePublicEnv } from "@/lib/supabase/public-config";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "baseline-product-foundation",
    milestone: "1-foundation",
    supabaseConfigured: hasSupabasePublicEnv(),
    timestamp: new Date().toISOString(),
  });
}
