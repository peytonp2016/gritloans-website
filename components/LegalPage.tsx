import type { ReactNode } from "react";
import { LEGAL, SITE } from "@/lib/data";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-row">
          <a href="/" className="nav-logo" aria-label="Grit Loans home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Grit Loans. Real Estate Investor Financing." width={900} height={300} />
          </a>
          <a href="/" className="legal-back">Back to home</a>
        </div>
      </header>
      <main className="section">
        <div className="wrap legal-page">
          <h1>{title}</h1>
          {!LEGAL.policiesApproved && (
            <p className="notice"><b>Draft for review.</b> This page is not final and needs approval before launch.</p>
          )}
          <p className="legal-date">Effective date: {LEGAL.effectiveDate ?? "to be set when approved"}</p>
          {children}
          <h2>Contact us</h2>
          <p>
            {LEGAL.entityName ?? SITE.name}
            {LEGAL.address && <><br />{LEGAL.address}</>}
            <br /><a href={"tel:" + SITE.phone.replace(/\D/g, "")}>{SITE.phone}</a>
            <br /><a href={"mailto:" + SITE.email}>{SITE.email}</a>
          </p>
        </div>
      </main>
    </>
  );
}
