// Shown only after someone submits the quote form. Not in the navigation, and kept out of search engines.
import type { Metadata } from "next";
import { SITE } from "@/lib/data";

const LIVE = process.env.NEXT_PUBLIC_LEAD_FORM_LIVE === "true";

export const metadata: Metadata = {
  title: "Quote Request | Grit Loans",
  robots: { index: false, follow: false },
};

export default function QuoteReceived() {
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
        <div className="wrap received">
          {!LIVE && (
            <p className="demo-flag"><b>Demo mode</b> Your request was not sent. This is a preview of the page people will see. To reach us now, call or email using the details below.</p>
          )}
          <h1>Thank you for your request</h1>
          <p>
            Someone from Grit Loans will reach out to you shortly. The form you filled out gives us a start, but we
            need a few more details to give you an accurate quote. We can get those by phone, text, or email.
          </p>

          <h2>Want your numbers without the call?</h2>
          <p>
            Fill out the full application. It gives us the information we need to work on your quote, so you do not
            have to talk with anyone first.
          </p>
          <ol>
            <li>Select the button below. It opens LendingPad, the site we use for applications.</li>
            <li>Create an account.</li>
            <li>Start a new application and answer the questions about you and the property.</li>
            <li>Submit it. We will review it and follow up with you.</li>
          </ol>
          <a className="btn btn-green btn-lg" href={SITE.applyUrl} target="_blank" rel="noopener noreferrer">Start My Application</a>
          <p>
            Questions? Call <a href={"tel:" + SITE.phone.replace(/\D/g, "")}>{SITE.phone}</a> or
            email <a href={"mailto:" + SITE.email}>{SITE.email}</a>.
          </p>
        </div>
      </main>
    </>
  );
}
