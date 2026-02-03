import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://primeledger.ai"),
  title: {
    default:
      "Prime Ledger | Strategic Financial Intelligence for Tomorrow's Leaders",
    template: "%s | Prime Ledger",
  },
  description:
    "Prime Ledger delivers cutting-edge financial intelligence, strategic banking solutions, and business analytics that empower leaders to make confident decisions in an evolving financial landscape.",
  keywords: [
    "fintech",
    "banking",
    "finance",
    "payments",
    "business intelligence",
    "financial technology",
    "capital markets",
    "digital banking",
    "financial analytics",
    "strategic finance",
  ],
  authors: [{ name: "Prime Ledger" }],
  creator: "Prime Ledger",
  publisher: "Prime Ledger",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://primeledger.ai",
    siteName: "Prime Ledger",
    title: "Prime Ledger | Strategic Financial Intelligence",
    description:
      "Cutting-edge financial intelligence and strategic banking solutions for tomorrow's leaders.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Prime Ledger - Strategic Financial Intelligence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Ledger | Strategic Financial Intelligence",
    description:
      "Cutting-edge financial intelligence and strategic banking solutions for tomorrow's leaders.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-cream text-charcoal`}
      >
        {children}
      </body>
    </html>
  );
}
