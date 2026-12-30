# Grit Loans website

The gritloans.com homepage, built with Next.js, React, and TypeScript, hosted on Vercel.

## How updates work

1. Ask Claude for a change (or edit the files yourself).
2. The change is pushed to a branch on GitHub.
3. Vercel builds a private preview link for that branch within a couple of minutes.
4. Check the preview. When it is approved, merge the branch into `main`.
5. Vercel publishes `main` to gritloans.com automatically.

Nothing reaches the live site without a merge into `main`.

## Where things live

| What | File |
| --- | --- |
| All wording, loan terms, FAQs, contact details | `lib/data.ts` |
| Show or hide the Recent Closings section | `FEATURES.showClosings` in `lib/data.ts` |
| Page sections | `components/HomePage.tsx` |
| Navigation and mobile menu | `components/Nav.tsx` |
| DSCR calculator | `components/Calculator.tsx`, math in `lib/dscr.ts` |
| Quote form | `components/QuoteForm.tsx`, validation in `lib/lead.ts` |
| Page shown after a quote request | `app/quote-received/page.tsx` |
| Server route that receives quote requests | `app/api/lead/route.ts` |
| Colors, type, layout | `app/globals.css` |
| Logo and images | `public/` |

## Settings in Vercel

Set these under Project > Settings > Environment Variables. See `.env.example`.

| Setting | What it does | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_LIVE` | `true` removes the "Preview build" bar and lets search engines index the site | off |
| `NEXT_PUBLIC_LEAD_FORM_LIVE` | `true` makes the quote form actually send requests | off (demo mode) |
| `LEAD_WEBHOOK_URL` | Private address the server forwards quote requests to (the Google script in `google/quote-requests.gs` for now, RAD CRM later) | empty |

Turn on the lead form only after `LEAD_WEBHOOK_URL` is set and a test submission has arrived where it should.

## Launch checklist

Everything here needs to be done and approved by Peyton before `NEXT_PUBLIC_SITE_LIVE` is set to `true`.

- [ ] Real phone number and email in `lib/data.ts`
- [ ] Legal entity name, NMLS or licensing details, and required disclosures in the footer
- [ ] Privacy Policy and Terms of Use pages
- [ ] Loan program terms confirmed, or unconfirmed ones removed
- [ ] Recent Closings replaced with approved real deals, or hidden (`showClosings: false`)
- [ ] Real or properly licensed photos (no generated images on closings)
- [ ] Quote form connected, consent wording added, and a test lead received
- [ ] Vercel plan upgraded to Pro (the free Hobby plan is for non-commercial use only)
- [ ] Domain connected (below) and the site checked on gritloans.com
- [ ] Peyton's sign-off on the whole page

## Connecting gritloans.com (GoDaddy)

Do this only when the site is approved to go public.

1. In Vercel: Project > Settings > Domains. Add `gritloans.com` and `www.gritloans.com`.
2. Vercel shows the exact DNS records it needs.
3. In GoDaddy: My Products > gritloans.com > DNS. Edit the existing `A` record for `@` and the `CNAME` record for `www` to match what Vercel shows. Remove any GoDaddy "parked" or forwarding records that conflict.
4. Do not change `MX` or email-related records. Those control email for the domain.
5. Back in Vercel, wait for both domains to show as valid. This can take from a few minutes to a few hours.

## Running it on a computer (optional)

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```
