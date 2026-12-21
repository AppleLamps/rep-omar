import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import SiteFrame from "@/components/SiteFrame";
import Footer from "@/components/Footer";
import { siteURL } from "@/lib/investigation";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700", "800"], display: "swap", variable: "--font-inter" });
const display = Playfair_Display({ subsets: ["latin"], weight: "700", display: "swap", variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(siteURL),
  title: { default: "Ilhan Omar, Tim Mynett & the Money Trail | Follow The Money", template: "%s | Follow The Money" },
  description: "Read the accountant’s email, testimony on debts between related companies, Ilhan Omar’s amended disclosures and the record of $11.25 million wired to Rose Lake Inc.",
  authors: [{ name: "Apple Lamps", url: "https://x.com/lamps_apple" }],
  alternates: { canonical: "/" },
  robots: { index: process.env.VERCEL_ENV !== "preview", follow: true },
  openGraph: { title: "Ilhan Omar, Tim Mynett & the Money Trail", description: "The House Ethics release explains Ilhan Omar’s amended filings. A CPA describes unanswered questions about debts between related companies. By Apple Lamps.", type: "website", url: "/", siteName: "Follow The Money", locale: "en_US" },
  twitter: { card: "summary_large_image", site: "@lamps_apple", creator: "@lamps_apple", title: "Ilhan Omar, Tim Mynett & the Money Trail", description: "The House Ethics release explains Ilhan Omar’s amended filings. A CPA describes unanswered questions about debts between related companies. By Apple Lamps." },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body className={inter.variable + " " + display.variable + " antialiased"}><SiteFrame>{children}<Footer /></SiteFrame></body></html>;
}
