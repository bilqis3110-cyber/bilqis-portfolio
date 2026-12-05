import type { Metadata, Viewport } from "next";
import { dmMono, fraunces, newsreader } from "@/lib/fonts";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bilqis Keysa Abiyana — Pelajar, Pemimpin, Pencerita",
    template: "%s — Bilqis Keysa Abiyana",
  },
  description:
    "Portofolio Bilqis Keysa Abiyana, pelajar SMAN 1 Gunungsindur, Ketua Pramuka 2025/2026, Master of Ceremony, penampil monolog dan puisi.",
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
    title: "Bilqis Keysa Abiyana — Pelajar, Pemimpin, Pencerita",
    description:
      "Dari panggung seminar hingga barisan Pramuka. Portofolio Bilqis Keysa Abiyana.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilqis Keysa Abiyana — Pelajar, Pemimpin, Pencerita",
    description:
      "Dari panggung seminar hingga barisan Pramuka. Portofolio Bilqis Keysa Abiyana.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#f2e9da",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${newsreader.variable} ${dmMono.variable}`}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
