import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export const metadata: Metadata = {
  metadataBase: new URL("https://gritloans.com"),
  title: "Grit Loans | Real Estate Investor Financing",
  description:
    "DSCR rental loans, fix-and-flip, bridge, and ground-up construction financing for real estate investors.",
  // Keep search engines out until the site is approved to go public.
  robots: SITE_LIVE ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: "Grit Loans | Real Estate Investor Financing",
    description: "DSCR rental loans, fix-and-flip, bridge, and ground-up construction financing for real estate investors.",
    url: "https://gritloans.com",
    siteName: "Grit Loans",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06203D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:ital,wght@1,700;1,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
