import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

// Fonts
const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

// SEO Metadata
export const metadata: Metadata = {
  title: "Sajja Weddings | Premium Wedding Planners in Pune",
  description:
    "Sajja Weddings offers premium wedding planning, décor, and event management services in Pune. Design | Decor | Celebrate.",
  keywords: [
    "wedding planner Pune",
    "premium event management",
    "wedding decor",
    "luxury weddings",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-stone-50 text-stone-800 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}