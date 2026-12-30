// Server-side lead intake. Runs on Vercel, never in the visitor's browser,
// so the destination URL and any credentials stay private.
//
// Today: validates the request and, if LEAD_WEBHOOK_URL is set, forwards it.
// If it is not set, nothing is sent anywhere and the route says so.
// Before going live: connect and test the destination (RAD CRM or a form-to-email
// service), add consent wording to the form, and confirm the privacy policy covers it.

import { NextResponse } from "next/server";
import { CONSENT_TEXT, PROGRAMS } from "@/lib/data";
import { LEAD_FIELD_ORDER, validateLead, type LeadFields } from "@/lib/lead";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Spam trap: a hidden field people never fill in.
  if (typeof body.company_website === "string" && body.company_website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const fields = Object.fromEntries(
    LEAD_FIELD_ORDER.map((k) => [k, typeof body[k] === "string" ? (body[k] as string).slice(0, 200) : ""])
  ) as LeadFields;

  const errors = validateLead(fields);
  if (Object.values(errors).some(Boolean)) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const destination = process.env.LEAD_WEBHOOK_URL;
  if (!destination) {
    return NextResponse.json({ ok: false, error: "Lead destination is not connected yet." }, { status: 503 });
  }

  const attribution = typeof body.attribution === "object" && body.attribution ? body.attribution : {};
  const lead = {
    ...fields,
    productName: PROGRAMS.find((p) => p.id === fields.product)?.name,
    consent: CONSENT_TEXT,
    amount: Number(fields.amount.replace(/\D/g, "")),
    attribution,
    submittedAt: new Date().toISOString(),
    source: "gritloans.com quote form",
  };

  try {
    const res = await fetch(destination, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!res.ok) throw new Error("Destination returned " + res.status);
    // Google scripts answer "200 OK" even when they fail, so require a clear yes.
    const result = await res.json().catch(() => null);
    if (result?.ok !== true) throw new Error("Destination did not confirm the request was saved");
  } catch (err) {
    // Do not log the lead itself: it contains personal information.
    console.error("Lead forwarding failed:", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json({ ok: false, error: "We could not send your request. Please call or email us." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
