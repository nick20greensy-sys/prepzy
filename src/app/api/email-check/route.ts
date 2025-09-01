import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST() {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: { user: process.env.SMTP_USER!, pass: process.env.SMTP_PASS! }
    });

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM!,
      to: process.env.SMTP_FROM!,
      subject: "Prepzy SMTP check",
      text: "SMTP looks good."
    });

    return NextResponse.json({ ok: true, messageId: info.messageId });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
