import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabaseClient";

// optional: stick to Node runtime for local dev consistency
export const runtime = "nodejs";

// GET: read latest 5 only
export async function GET() {
  const { data, error } = await supabase
    .from("ping")
    .select("id,note,created_at")
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) return NextResponse.json({ ok: false, step: "select", error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, latest: data });
}

// POST: add a row when you actually want to
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const note = body?.note || "hello from prepzy";

  const { data, error } = await supabase
    .from("ping")
    .insert({ note })
    .select("id,note,created_at")
    .single();

  if (error) return NextResponse.json({ ok: false, step: "insert", error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, inserted: data });
}
