import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | Grit Loans" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This policy explains what information Grit Loans collects through gritloans.com, how we use it, and the choices you have.</p>

      <h2>Information we collect</h2>
      <ul>
        <li><b>Information you send us.</b> When you request a quote, we ask for your name, email, phone number, loan type, property state, estimated loan amount, and estimated credit score range.</li>
        <li><b>How you found us.</b> A quote request may include the page you landed on, the website that referred you, and campaign or referral tags in the link you used.</li>
        <li><b>Technical information.</b> Our hosting and font providers may receive basic information such as your IP address and browser type when a page loads.</li>
      </ul>
      <p>Please do not send Social Security numbers, bank statements, or other sensitive documents through the quote form. Numbers you enter in the DSCR calculator stay in your browser and are not sent to us.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your request and discuss financing options</li>
        <li>To process an application if you choose to apply</li>
        <li>To understand which referrals and marketing bring people to us</li>
        <li>To protect the site and meet legal obligations</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We may share information with companies that help us run the business, such as website hosting, customer management, and loan processing providers. If you pursue a loan, we may also share information with lending partners, processors, and others involved in that loan. We may share information when the law requires it.</p>

      <h2>Loan applications</h2>
      <p>Applications are completed through a separate loan application system. Information you provide there may be covered by additional notices.</p>

      <h2>Keeping information safe</h2>
      <p>We use reasonable measures to protect the information we receive. No website or storage system is completely secure.</p>

      <h2>Your choices</h2>
      <p>You can ask us to access, correct, or delete your information, or to stop contacting you, by using the contact details below. Some records must be kept for legal or business reasons. Depending on your state, you may have additional rights.</p>

      <h2>Children</h2>
      <p>This site is for real estate investors and is not directed to children under 13.</p>

      <h2>Changes</h2>
      <p>We may update this policy. The effective date above shows when it last changed.</p>
    </LegalPage>
  );
}
