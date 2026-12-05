import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Ruang Editor",
    template: "%s — Ruang Editor",
  },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-svh bg-paper text-wine-deep">{children}</div>;
}
