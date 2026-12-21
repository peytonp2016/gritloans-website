"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { PROGRAMS, STATES, SITE } from "@/lib/data";
import { EMPTY_LEAD, LEAD_FIELD_ORDER, validateLead, type LeadFields } from "@/lib/lead";

// The form only sends data when this is "true" in Vercel's settings.
const LIVE = process.env.NEXT_PUBLIC_LEAD_FORM_LIVE === "true";

type Key = keyof LeadFields;

function formatPhone(text: string) {
  const d = text.replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
function formatAmount(text: string) {
  const d = text.replace(/\D/g, "").slice(0, 10);
  return d ? Number(d).toLocaleString("en-US") : "";
}

// Campaign and referral attribution from the landing URL (utm_* and ref).
function readAttribution() {
  try {
    const p = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ref"];
    return {
      ...Object.fromEntries(keys.filter((k) => p.get(k)).map((k) => [k, (p.get(k) || "").slice(0, 120)])),
      landingPage: window.location.pathname,
      referrer: document.referrer ? new URL(document.referrer).hostname : "",
    };
  } catch {
    return {};
  }
}

function Field({ id, label, error, children }: { id: string; label: string; error: string; children: ReactNode }) {
  return (
    <div className={"field" + (error ? " has-error" : "")}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="error" id={id + "-error"} role="alert">{error}</p>}
    </div>
  );
}

export default function QuoteForm({ preselect }: { preselect: { value: string; tick: number } }) {
  const [vals, setVals] = useState<LeadFields>(EMPTY_LEAD);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [trap, setTrap] = useState("");

  useEffect(() => {
    if (preselect.value) {
      setVals((v) => ({ ...v, product: preselect.value }));
      setStatus("idle");
    }
  }, [preselect]);

  const errors = validateLead(vals);
  const show = (k: Key) => (touched[k] ? errors[k] : "");

  const change = (k: Key, fmt?: (s: string) => string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setVals((v) => ({ ...v, [k]: fmt ? fmt(e.target.value) : e.target.value }));
  const props = (k: Key) => ({
    id: "q-" + k,
    name: k,
    value: vals[k],
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    "aria-invalid": show(k) ? (true as const) : undefined,
    "aria-describedby": show(k) ? `q-${k}-error` : undefined,
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(Object.fromEntries(LEAD_FIELD_ORDER.map((k) => [k, true])));
    const firstBad = LEAD_FIELD_ORDER.find((k) => errors[k]);
    if (firstBad) {
      document.getElementById("q-" + firstBad)?.focus();
      return;
    }
    if (!LIVE) {
      // DEMO MODE: nothing is sent or stored.
      setStatus("done");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...vals, company_website: trap, attribution: readAttribution() }),
      });
      setStatus(res.ok ? "done" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const reset = () => {
    setVals(EMPTY_LEAD);
    setTouched({});
    setStatus("idle");
  };

  const errorCount = LEAD_FIELD_ORDER.filter((k) => touched[k] && errors[k]).length;
  const productName = PROGRAMS.find((p) => p.id === vals.product)?.name;
  const stateName = STATES.find((s) => s[0] === vals.state)?.[1];

  return (
    <section id="quote" className="section section-navy quote">
      <div className="wrap quote-grid">
        <div className="quote-copy">
          <p className="eyebrow eyebrow-light">Get a quote</p>
          <h2>Tell us about your deal</h2>
          <p className="lede">Six quick fields. A person reviews every request and follows up to talk through your options.</p>
          <ul className="checks">
            <li>No Social Security number needed to ask</li>
            <li>No documents to upload at this step</li>
            <li>Sending a request does not commit you to anything</li>
          </ul>
          <div className="contact-card">
            <p className="contact-title">Prefer to talk?</p>
            <p><a href={"tel:" + SITE.phone.replace(/\D/g, "")}>{SITE.phone}</a></p>
            <p><a href={"mailto:" + SITE.email}>{SITE.email}</a></p>
          </div>
        </div>

        <div className="quote-card">
          {!LIVE && <p className="demo-flag"><b>Demo mode</b> This form does not send or store anything yet.</p>}

          {status === "done" ? (
            <div className="done" role="status">
              <div className="done-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              {LIVE ? (
                <>
                  <h3>Thanks. Your request is in.</h3>
                  <p>Someone from Grit Loans will follow up to talk through your options.</p>
                </>
              ) : (
                <>
                  <h3>The form works. Nothing was sent.</h3>
                  <p>Every field passed validation. Once the form is connected, this request would go to the Grit Loans team:</p>
                  <dl className="done-list">
                    <div><dt>Name</dt><dd>{vals.name.trim()}</dd></div>
                    <div><dt>Email</dt><dd>{vals.email.trim()}</dd></div>
                    <div><dt>Phone</dt><dd>{vals.phone}</dd></div>
                    <div><dt>Loan product</dt><dd>{productName}</dd></div>
                    <div><dt>Property state</dt><dd>{stateName}</dd></div>
                    <div><dt>Estimated loan amount</dt><dd>${vals.amount}</dd></div>
                  </dl>
                </>
              )}
              <button type="button" className="btn btn-outline" id="q-reset" onClick={reset}>Start a new request</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate aria-label="Financing inquiry">
              {errorCount > 0 && (
                <p className="form-alert" role="alert">
                  {errorCount === 1 ? "1 field needs attention." : `${errorCount} fields need attention.`}
                </p>
              )}
              {status === "failed" && (
                <p className="form-alert" role="alert">
                  We could not send your request. Please try again, or call {SITE.phone}.
                </p>
              )}
              <Field id="q-name" label="Full name" error={show("name")}>
                <input type="text" autoComplete="name" {...props("name")} onChange={change("name")} />
              </Field>
              <div className="field-pair">
                <Field id="q-email" label="Email" error={show("email")}>
                  <input type="email" autoComplete="email" inputMode="email" {...props("email")} onChange={change("email")} />
                </Field>
                <Field id="q-phone" label="Phone" error={show("phone")}>
                  <input type="tel" autoComplete="tel" inputMode="tel" placeholder="(555) 555-5555" {...props("phone")} onChange={change("phone", formatPhone)} />
                </Field>
              </div>
              <Field id="q-product" label="Loan product" error={show("product")}>
                <select {...props("product")} onChange={change("product")}>
                  <option value="">Select a loan product</option>
                  {PROGRAMS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </Field>
              <div className="field-pair">
                <Field id="q-state" label="Property state" error={show("state")}>
                  <select {...props("state")} onChange={change("state")}>
                    <option value="">Select a state</option>
                    {STATES.map(([abbr, name]) => <option key={abbr} value={abbr}>{name}</option>)}
                  </select>
                </Field>
                <Field id="q-amount" label="Estimated loan amount" error={show("amount")}>
                  <div className="money-input">
                    <span aria-hidden="true">$</span>
                    <input type="text" inputMode="numeric" autoComplete="off" placeholder="350,000" {...props("amount")} onChange={change("amount", formatAmount)} />
                  </div>
                </Field>
              </div>
              <div className="trap" aria-hidden="true">
                <label htmlFor="q-company-website">Company website</label>
                <input id="q-company-website" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-green btn-block btn-lg" id="q-submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Request My Quote"}
              </button>
              <p className="fine">Consent and privacy language will appear here once it has been reviewed.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
