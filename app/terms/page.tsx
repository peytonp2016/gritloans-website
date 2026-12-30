import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Use | Grit Loans" };

export default function Terms() {
  return (
    <LegalPage title="Terms of Use">
      <p>These terms apply to your use of gritloans.com. By using the site, you agree to them.</p>

      <h2>Not an offer to lend</h2>
      <p>The site provides general information about financing for real estate investors. Nothing here is an offer, an approval, or a commitment to lend. All loans are subject to borrower and property review, underwriting approval, and applicable licensing requirements.</p>

      <h2>Business purposes only</h2>
      <p>The financing described on this site is for business and investment purposes. It is not for personal, family, or household use.</p>

      <h2>Rates, terms, and availability</h2>
      <p>Program details are examples and can change without notice. Your actual terms depend on the property, the borrower, the loan program, and the market. Programs may not be available in every state.</p>

      <h2>Calculator</h2>
      <p>The DSCR calculator gives an estimate based on the numbers you enter. Lenders may calculate DSCR differently. The result is not a loan decision.</p>

      <h2>No professional advice</h2>
      <p>The site does not provide legal, tax, or financial advice. Talk with your own advisors before making a decision.</p>

      <h2>Using the site</h2>
      <p>Please provide accurate information, and do not misuse the site, interfere with how it works, or try to access systems you are not authorized to use.</p>

      <h2>Our content</h2>
      <p>The Grit Loans name, logo, and site content may not be copied or used without permission.</p>

      <h2>Other websites</h2>
      <p>The site may link to services run by other companies, such as a loan application portal. Their own terms and privacy policies apply.</p>

      <h2>Limits on responsibility</h2>
      <p>The site is provided as is. To the extent the law allows, Grit Loans is not responsible for losses that result from using the site or relying on its general information.</p>

      <h2>Changes</h2>
      <p>We may update these terms. The effective date above shows when they last changed.</p>
    </LegalPage>
  );
}
