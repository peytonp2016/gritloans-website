"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Nav from "./Nav";
import Calculator from "./Calculator";
import QuoteForm from "./QuoteForm";
import { Photo } from "./Scene";
import {
  CLOSINGS, FAQS, FEATURES, HIGHLIGHT_LABELS, LEGAL, NAV_LINKS, PROGRAMS, SITE, STEPS, VALUES,
  type Program, type ProgramId, type ValueKey,
} from "@/lib/data";
import { scrollToId } from "@/lib/dscr";

const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_LIVE === "true";
const LINKS = NAV_LINKS.filter((l) => l.id !== "closings" || FEATURES.showClosings);

type OnQuote = (id?: ProgramId) => void;

const Arrow = () => (
  <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M9 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

function Hero({ onQuote }: { onQuote: OnQuote }) {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-light">{SITE.tagline}</p>
          <h1>Financing built for <em>real estate investors</em></h1>
          <p className="hero-sub">
            DSCR rental loans, fix-and-flip, bridge, and ground-up construction financing.
            Clear answers from people who understand investment property.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-green btn-lg" onClick={() => onQuote()}>Get a Quote <Arrow /></button>
            <button type="button" className="btn btn-ghost btn-lg" onClick={() => scrollToId("programs")}>Explore Loan Programs</button>
          </div>
          <ul className="hero-values" aria-label="What we stand for">
            {VALUES.map((v) => <li key={v.key}>{v.title}</li>)}
          </ul>
        </div>
        <div className="hero-art">
          <Photo variant="hero" className="hero-photo" />
          <button type="button" className="hero-chip" onClick={() => scrollToId("calculator")}>
            <span className="hero-chip-k">Rent ÷ PITIA</span>
            <span className="hero-chip-v">Check a property&apos;s DSCR <Arrow /></span>
          </button>
        </div>
      </div>
    </section>
  );
}

function Highlights({ program, more = false }: { program: Program; more?: boolean }) {
  return (
    <dl className="highlights">
      {HIGHLIGHT_LABELS.map(([key, label]) => (
        <div key={key}>
          <dt>{label}</dt>
          {program.highlights[key] ? <dd>{program.highlights[key]}</dd> : <dd className="tbc">To be confirmed</dd>}
        </div>
      ))}
      {more && program.more.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

function ProgramDetails({ program, onClose, onQuote }: { program: Program; onClose: () => void; onQuote: OnQuote }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      before?.focus?.();
    };
  }, [onClose]);
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button type="button" className="modal-close" id="modal-close" ref={closeRef} onClick={onClose} aria-label="Close program details">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </button>
        <p className="eyebrow">Program details</p>
        <h3 id="modal-title" className="modal-title">{program.name}</h3>
        <p className="modal-blurb">{program.blurb}</p>
        <h4>Often a fit for</h4>
        <ul className="uses">{program.uses.map((u) => <li key={u}>{u}</li>)}</ul>
        <h4>Program highlights</h4>
        <Highlights program={program} more />
        <p className="modal-note">
          Draft terms pending confirmation. Actual terms depend on the property, the borrower, and the market,
          and can change. This is not a commitment to lend.
        </p>
        <button type="button" className="btn btn-green btn-block btn-lg" id="modal-quote" onClick={() => { onClose(); onQuote(program.id); }}>
          Request a quote <Arrow />
        </button>
      </div>
    </div>
  );
}

function Programs({ onQuote, flash }: { onQuote: OnQuote; flash: string }) {
  const [detail, setDetail] = useState<ProgramId | null>(null);
  const open = PROGRAMS.find((p) => p.id === detail);
  return (
    <section id="programs" className="section">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Loan programs</p>
          <h2>Four ways to finance the deal</h2>
          <p className="lede">Compare the highlights to see where your deal fits, then request a quote or open the full program details.</p>
          <p className="notice">
            <b>Draft terms.</b> These highlights come from the current DSCR World site and need confirmation before launch.
          </p>
        </div>
        <div className="cards">
          {PROGRAMS.map((p) => (
            <article key={p.id} id={"program-" + p.id} className={"card" + (flash === p.id ? " is-flash" : "")}>
              <Photo variant={p.scene} className="card-photo" />
              <div className="card-body">
                {p.primary && <span className="pill">Our primary program</span>}
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <Highlights program={p} />
                <div className="card-actions">
                  <button type="button" className="card-cta" onClick={() => onQuote(p.id)}>
                    Request a quote <Arrow />
                  </button>
                  <button type="button" className="card-more" onClick={() => setDetail(p.id)}>
                    View program details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="disclaimer">
          Highlights are general program information, not an offer. Terms depend on the property, the borrower, and the market, and can change.
        </p>
      </div>
      {open && <ProgramDetails program={open} onClose={() => setDetail(null)} onQuote={onQuote} />}
    </section>
  );
}

const VALUE_ICONS: Record<ValueKey, React.ReactElement> = {
  speed: <path d="M13 2L4 14h6l-1 8 9-12h-6z" />,
  sense: <path d="M12 3a7 7 0 00-4 12.7V18h8v-2.3A7 7 0 0012 3zM9 21h6" />,
  reliability: <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5" />,
};

function Why() {
  return (
    <section id="why" className="section section-navy why">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow eyebrow-light">Why Grit Loans</p>
          <h2>Three things you can count on</h2>
        </div>
        <ol className="values">
          {VALUES.map((v) => (
            <li key={v.key}>
              <div className="value-top">
                <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{VALUE_ICONS[v.key]}</svg>
              </div>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
              <p className="value-benefit">{v.benefit}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Process({ onQuote }: { onQuote: OnQuote }) {
  return (
    <section id="process" className="section">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">How it works</p>
          <h2>From first call to funded in four steps</h2>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="center">
          <button type="button" className="btn btn-navy btn-lg" onClick={() => onQuote()}>Start with step one <Arrow /></button>
        </div>
      </div>
    </section>
  );
}

function Closings() {
  return (
    <section id="closings" className="section section-mist">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Recent closings</p>
          <h2>Deals we have funded</h2>
          <p className="notice">
            <b>Example layout.</b> These cards are placeholders. Real transactions will replace them once details are approved.
          </p>
        </div>
        <div className="closings">
          {CLOSINGS.map((c) => (
            <article key={c.program} className="closing">
              <div className="closing-body">
                <span className="closing-flag">Example</span>
                <p className="closing-program">{c.program}</p>
                <h3>{c.type}</h3>
                <dl>
                  <div><dt>Loan amount</dt><dd>To be added</dd></div>
                  <div><dt>Location</dt><dd>City, State</dd></div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section">
      <div className="wrap faq-grid">
        <div className="section-head">
          <p className="eyebrow">Questions</p>
          <h2>Frequently asked questions</h2>
          <p className="lede">General information about our loan programs. It is not a commitment to lend.</p>
        </div>
        <div className="faq">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={"faq-item" + (isOpen ? " is-open" : "")}>
                <h3>
                  <button type="button" id={"faq-btn-" + i} aria-expanded={isOpen} aria-controls={"faq-panel-" + i}
                    onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{f.q}</span>
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div id={"faq-panel-" + i} role="region" aria-labelledby={"faq-btn-" + i} className="faq-panel" hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LegalSlot({ label, value }: { label: string; value: string | null }) {
  return <li>{value ?? <><span className="ph">Placeholder</span> {label}</>}</li>;
}

function Footer({ onQuote, onProgram }: { onQuote: OnQuote; onProgram: (id: ProgramId) => void }) {
  const go = (id: string) => (e: MouseEvent) => { e.preventDefault(); scrollToId(id); };
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="logo-plate"><img src="/logo.png" alt="Grit Loans. Real Estate Investor Financing." width={900} height={300} /></div>
          <p>Financing for real estate investors. Speed, common-sense lending, and reliability.</p>
          <button type="button" className="btn btn-green" onClick={() => onQuote()}>Get a Quote</button>
        </div>
        <div>
          <h3>Loan programs</h3>
          <ul>{PROGRAMS.map((p) => <li key={p.id}><button type="button" onClick={() => onProgram(p.id)}>{p.short}</button></li>)}</ul>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            <li><a href="#calculator" onClick={go("calculator")}>DSCR Calculator</a></li>
            <li><a href="#process" onClick={go("process")}>How It Works</a></li>
            {FEATURES.showClosings && <li><a href="#closings" onClick={go("closings")}>Recent Closings</a></li>}
            <li><a href="#faq" onClick={go("faq")}>FAQ</a></li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul className="footer-contact">
            <li><a href={"tel:" + SITE.phone.replace(/\D/g, "")}>{SITE.phone}</a></li>
            <li><a href={"mailto:" + SITE.email}>{SITE.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap legal">
        <ul className="legal-slots" aria-label="Legal information">
          <li><a href="/privacy">Privacy Policy</a></li>
          <li><a href="/terms">Terms of Use</a></li>
          <LegalSlot label="Legal company name" value={LEGAL.entityName} />
          <LegalSlot label="Company NMLS" value={LEGAL.companyNmls && "Company NMLS #" + LEGAL.companyNmls} />
          <LegalSlot label="Peyton Pedersen NMLS" value={LEGAL.individualNmls && "Peyton Pedersen NMLS #" + LEGAL.individualNmls} />
          <LegalSlot label="Business address" value={LEGAL.address} />
        </ul>
        <p>
          Grit Loans offers financing for business and investment purposes only. Loans are not for personal, family,
          or household use. Nothing on this site is an offer or a commitment to lend. All loans are subject to borrower and property review,
          underwriting approval, and applicable state licensing requirements. Rates, terms, and programs can change
          without notice and may not be available in every state.
        </p>
        <p>© {new Date().getFullYear()} {LEGAL.entityName ?? SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function HomePage() {
  const [preselect, setPreselect] = useState({ value: "", tick: 0 });
  const [flash, setFlash] = useState("");

  const onQuote: OnQuote = (programId) => {
    if (programId) setPreselect((p) => ({ value: programId, tick: p.tick + 1 }));
    scrollToId("quote");
  };
  const onProgram = (programId: ProgramId) => {
    scrollToId("program-" + programId);
    setFlash(programId);
    window.setTimeout(() => setFlash(""), 1800);
  };

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); scrollToId("main"); }}>Skip to content</a>
      {!SITE_LIVE && (
        <p className="preview-bar"><b>Preview build</b> Forms run in demo mode. Closings are examples. Loan terms and legal text are drafts.</p>
      )}
      <Nav onQuote={() => onQuote()} onProgram={onProgram} links={LINKS} />
      <main id="main">
        <Hero onQuote={onQuote} />
        <Calculator onQuote={onQuote} />
        <Programs onQuote={onQuote} flash={flash} />
        <Why />
        <Process onQuote={onQuote} />
        {FEATURES.showClosings && <Closings />}
        <Faq />
        <QuoteForm preselect={preselect} />
      </main>
      <Footer onQuote={onQuote} onProgram={onProgram} />
    </>
  );
}
