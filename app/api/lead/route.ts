import { NextRequest, NextResponse } from "next/server";
import { createContactSubmission } from "@/lib/contact-submissions";

const FROM_ADDRESS = "FounderStreet <hi@founderstreet.in>";
const LEADS_INBOX = process.env.LEADS_INBOX_EMAIL || "hi@founderstreet.in";

const esc = (s: string) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function bad(msg: string, status = 400) {
  return NextResponse.json({ error: msg }, { status });
}

/** Emails the lead to the team. Returns false if email is not configured. */
async function sendLeadEmail(lead: { name: string; phone: string; email: string; service: string }): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY not set, skipping lead email");
    return false;
  }

  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Looking for", lead.service],
    ["Came from", "Home page: What are you looking for?"],
  ];
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;">
    <h2 style="color:#1B4332;">New lead: ${esc(lead.service)}</h2>
    <table style="border-collapse:collapse;width:100%;font-size:14px;">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:8px 12px;border:1px solid #E0E0DC;font-weight:600;color:#3d4246;vertical-align:top;white-space:nowrap;">${k}</td><td style="padding:8px 12px;border:1px solid #E0E0DC;color:#5A5A5A;">${esc(v)}</td></tr>`
        )
        .join("")}
    </table>
  </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM_ADDRESS,
      to: [LEADS_INBOX],
      subject: `New lead: ${lead.name} wants ${lead.service}`.replace(/[\r\n]+/g, " ").slice(0, 200),
      html,
      reply_to: lead.email,
    }),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`);
  return true;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return bad("Invalid request");
  }
  if (!body || typeof body !== "object") return bad("Invalid request");
  const o = body as Record<string, unknown>;
  const str = (k: string, max: number) => (typeof o[k] === "string" ? (o[k] as string).trim().slice(0, max) : "");

  // Hidden field that only bots fill in. Pretend it worked.
  if (str("website", 200)) return NextResponse.json({ ok: true });

  const name = str("name", 100);
  const phone = str("phone", 30);
  const email = str("email", 254);
  const service = str("service", 200);

  if (name.length < 2) return bad("Please enter your name");
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15 || !/^[\d\s()+-]+$/.test(phone)) return bad("Please enter a valid phone number");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("Please enter a valid email address");
  if (!service) return bad("Please choose a service");

  const [firstName, ...rest] = name.split(/\s+/);
  let saved = false;
  try {
    const row = await createContactSubmission({
      firstName,
      lastName: rest.join(" ") || "-",
      email,
      phone,
      service,
      stage: "Not specified",
      message: `Quick enquiry from the home page. Interested in: ${service}`,
    });
    saved = !!row;
  } catch (e) {
    console.error("Lead save failed:", e);
  }

  let emailed = false;
  try {
    emailed = await sendLeadEmail({ name, phone, email, service });
  } catch (e) {
    console.error("Lead email failed:", e);
  }

  // The visitor only sees success if we kept the lead somewhere.
  if (!saved && !emailed) return bad("We could not send your details. Please try again or email us.", 503);
  return NextResponse.json({ ok: true });
}
