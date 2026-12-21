"use client";

import { useState, type ChangeEvent } from "react";
import { calcDscr, money, toNumber } from "@/lib/dscr";
import type { ProgramId } from "@/lib/data";

type Key = "rent" | "pi" | "taxes" | "insurance" | "dues";
type PeriodKey = "taxes" | "insurance";
type Period = "month" | "year";

const FIELDS: { key: Key; label: string; hint?: string; period?: boolean }[] = [
  { key: "rent", label: "Monthly rental income", hint: "Current or expected market rent" },
  { key: "pi", label: "Monthly principal and interest", hint: "The loan payment before taxes and insurance" },
  { key: "taxes", label: "Property taxes", period: true },
  { key: "insurance", label: "Insurance", period: true },
  { key: "dues", label: "Association dues", hint: "Monthly HOA or condo dues. Enter 0 if none." },
];

const START: Record<Key, string> = { rent: "2600", pi: "1520", taxes: "280", insurance: "120", dues: "0" };
const START_PERIOD: Record<PeriodKey, Period> = { taxes: "month", insurance: "month" };

const PARTS: { key: Exclude<Key, "rent">; label: string; color: string }[] = [
  { key: "pi", label: "Principal and interest", color: "#8FB6E3" },
  { key: "taxes", label: "Taxes", color: "#5C8CC4" },
  { key: "insurance", label: "Insurance", color: "#DCE6F2" },
  { key: "dues", label: "Dues", color: "#3A679C" },
];

function clean(text: string) {
  const t = text.replace(/[^0-9.]/g, "");
  const i = t.indexOf(".");
  return i === -1 ? t : t.slice(0, i + 1) + t.slice(i + 1).replace(/\./g, "").slice(0, 2);
}

function Gauge({ ratio }: { ratio: number | null }) {
  const pct = ratio == null ? 0 : Math.max(0, Math.min(1, ratio / 2)) * 100;
  const below = ratio != null && ratio < 1;
  return (
    <div className="gauge">
      <svg viewBox="0 -18 300 196" aria-hidden="true">
        <path d="M 30 150 A 120 120 0 0 1 270 150" pathLength={100} className="gauge-track" />
        {pct > 0 && (
          <path d="M 30 150 A 120 120 0 0 1 270 150" pathLength={100} className={"gauge-value" + (below ? " is-below" : "")}
            style={{ strokeDasharray: pct + " 100" }} />
        )}
        <line x1="150" y1="6" x2="150" y2="50" className="gauge-tick" />
        <text x="150" y="-4" textAnchor="middle" className="gauge-label">1.00</text>
        <text x="30" y="174" textAnchor="middle" className="gauge-label">0</text>
        <text x="270" y="174" textAnchor="middle" className="gauge-label">2.00+</text>
      </svg>
      <div className="gauge-read">
        <span className="gauge-num">{ratio == null ? "0.00" : ratio.toFixed(2)}</span>
        <span className="gauge-cap">Estimated DSCR</span>
      </div>
    </div>
  );
}

export default function Calculator({ onQuote }: { onQuote: (id?: ProgramId) => void }) {
  const [vals, setVals] = useState(START);
  const [period, setPeriod] = useState(START_PERIOD);

  const monthly = (k: PeriodKey) => (period[k] === "year" ? toNumber(vals[k]) / 12 : toNumber(vals[k]));
  const n = {
    rent: toNumber(vals.rent),
    pi: toNumber(vals.pi),
    taxes: monthly("taxes"),
    insurance: monthly("insurance"),
    dues: toNumber(vals.dues),
  };
  const { pitia, ratio, difference } = calcDscr(n);

  let summary: string;
  if (ratio == null) summary = "Enter your monthly payment figures to see an estimate.";
  else if (n.rent === 0) summary = "Enter the monthly rent to see an estimate.";
  else if (ratio >= 1)
    summary = `Rent covers the full payment ${ratio.toFixed(2)} times, leaving ${money(difference)} a month before other expenses.`;
  else summary = `Rent covers ${Math.round(ratio * 100)}% of the payment. The shortfall is ${money(-difference)} a month.`;

  const set = (k: Key) => (e: ChangeEvent<HTMLInputElement>) => setVals((v) => ({ ...v, [k]: clean(e.target.value) }));

  return (
    <section id="calculator" className="section section-mist">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">DSCR calculator</p>
          <h2>Run the numbers on your rental</h2>
          <p className="lede">
            DSCR compares a property&apos;s rent with its monthly payment. Enter your figures and the estimate updates as you type.
          </p>
        </div>

        <div className="calc">
          <form className="calc-inputs" onSubmit={(e) => e.preventDefault()} noValidate>
            {FIELDS.map((f) => (
              <div className="field" key={f.key}>
                <div className="field-top">
                  <label htmlFor={"calc-" + f.key}>{f.label}</label>
                  {f.period && (
                    <div className="seg" role="group" aria-label={f.label + " entered per month or per year"}>
                      {(["month", "year"] as Period[]).map((p) => (
                        <button key={p} type="button" id={`calc-${f.key}-${p}`} aria-pressed={period[f.key as PeriodKey] === p}
                          onClick={() => setPeriod((s) => ({ ...s, [f.key]: p }))}>
                          Per {p}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="money-input">
                  <span aria-hidden="true">$</span>
                  <input id={"calc-" + f.key} type="text" inputMode="decimal" autoComplete="off"
                    value={vals[f.key]} onChange={set(f.key)} placeholder="0"
                    aria-describedby={f.hint ? `calc-${f.key}-hint` : undefined} />
                </div>
                {f.hint && <p className="hint" id={`calc-${f.key}-hint`}>{f.hint}</p>}
              </div>
            ))}
            <button type="button" className="link-btn" id="calc-reset" onClick={() => { setVals(START); setPeriod(START_PERIOD); }}>
              Reset to example figures
            </button>
          </form>

          <div className="calc-result" aria-live="polite">
            <Gauge ratio={n.rent === 0 && ratio != null ? 0 : ratio} />
            <p className="calc-summary">{summary}</p>

            <dl className="calc-rows">
              <div><dt>Monthly rent</dt><dd>{money(n.rent)}</dd></div>
              <div><dt>Monthly payment (PITIA)</dt><dd>{money(pitia)}</dd></div>
            </dl>

            {pitia > 0 && (
              <div className="stack">
                <div className="stack-bar" aria-hidden="true">
                  {PARTS.filter((p) => n[p.key] > 0).map((p) => (
                    <i key={p.key} style={{ flexGrow: n[p.key], background: p.color }} />
                  ))}
                </div>
                <ul className="stack-key">
                  {PARTS.filter((p) => n[p.key] > 0).map((p) => (
                    <li key={p.key}><i style={{ background: p.color }} />{p.label} <b>{money(n[p.key])}</b></li>
                  ))}
                </ul>
              </div>
            )}

            <p className="formula">Estimated DSCR = monthly rent ÷ monthly PITIA. A ratio of 1.00 means rent equals the payment.</p>
            <button type="button" className="btn btn-green btn-block" id="calc-cta" onClick={() => onQuote("dscr")}>
              Get a quote for this property
            </button>
          </div>
        </div>

        <p className="disclaimer">
          This calculator is an educational estimate using a simplified rent-to-PITIA method. It is not a loan approval,
          a quote, or a commitment to lend. Actual lender calculations and eligibility criteria may vary.
        </p>
      </div>
    </section>
  );
}
