import type { Metadata, Viewport } from "next";
import { bodoni, manrope, pinyon } from "@/lib/fonts";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bilqis Keysa Abiyana — Student Leader & Storyteller",
    template: "%s — Bilqis Keysa Abiyana",
  },
  description:
    "Portofolio Bilqis Keysa Abiyana — pelajar SMAN 1 Gunungsindur, Ketua Pramuka 2025/2026, public speaker, penampil monolog dan puisi.",
  keywords: [
    "Bilqis Keysa Abiyana",
    "portofolio pelajar",
    "SMAN 1 Gunungsindur",
    "public speaking",
    "Master of Ceremony",
    "Pramuka",
  ],
  authors: [{ name: "Bilqis Keysa Abiyana" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Bilqis Keysa Abiyana",
    title: "Bilqis Keysa Abiyana — Student Leader & Storyteller",
    description:
      "Cerita tentang keberanian, kepemimpinan, dan suara yang dilatih. Portofolio Bilqis Keysa Abiyana.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilqis Keysa Abiyana — Student Leader & Storyteller",
    description:
      "Cerita tentang keberanian, kepemimpinan, dan suara yang dilatih.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#1a0508",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${bodoni.variable} ${manrope.variable} ${pinyon.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
