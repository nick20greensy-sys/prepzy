import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabaseClient";

export const runtime = "nodejs";

function mask(v?: string) {
  if (!v) return null;
  return v.slice(0, 4) + "..." + v.slice(-4);
}

export async function GET() {
  const t0 = Date.now();

  const env = {
    NEXT_PUBLIC_SUPABASE_URL: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SMTP_HOST: !!process.env.SMTP_HOST,
    SMTP_PORT: !!process.env.SMTP_PORT,
    SMTP_USER: !!process.env.SMTP_USER,
    SMTP_PASS: !!process.env.SMTP_PASS,
    SMTP_FROM: !!process.env.SMTP_FROM,
    OPENAI_API_KEY: !!process.env.OPENAI_API_KEY,
    ANTHROPIC_API_KEY: !!process.env.ANTHROPIC_API_KEY
  };

  const { data, error } = await supabase
    .from("ping")
    .select("id,note,created_at")
    .order("created_at", { ascending: false })
    .limit(1);

  const t1 = Date.now();

  return NextResponse.json({
    ok: !error,
    env,
    sample: data?.[0] || null,
    latency_ms: t1 - t0,
    supabase_url_masked: mask(process.env.NEXT_PUBLIC_SUPABASE_URL),
    anon_key_masked: mask(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    error: error?.message || null
  }, { status: error ? 500 : 200 });
}
