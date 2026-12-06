import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  InstagramIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { AvailabilityBadge } from "@/components/site/availability-badge";
import { ContactForm } from "@/components/site/contact-form";
import { PageHeader } from "@/components/site/page-header";
import { getSiteContent } from "@/lib/data";
import { instagramHref, whatsappHref } from "@/lib/links";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Bilqis Keysa Abiyana untuk undangan MC, kolaborasi pertunjukan, kepanitiaan, atau percakapan.",
  alternates: { canonical: "/kontak" },
};

export default async function KontakPage() {
  const site = await getSiteContent();
  const wa = site.whatsapp ? whatsappHref(site.whatsapp) : null;

  return (
    <div className="pb-8">
      <PageHeader
        index="04"
        label="Contact"
        page="Let's talk — 2026"
        title={
          <>
            Mari
            <br />
            <em className="text-rose">bercerita.</em>
          </>
        }
        lead={site.availability}
        aside={
          <div className="space-y-4 border-t border-cream/15 pt-4">
            <div>
              <p className="label mb-1 text-[8px] text-cream/35">Balasan</p>
              <p className="font-body text-xs text-cream/65">1–2 hari</p>
            </div>
            <div>
              <p className="label mb-1 text-[8px] text-cream/35">Lokasi</p>
              <p className="font-body text-xs text-cream/65">{site.location}</p>
            </div>
            <div>
              <p className="label mb-1 text-[8px] text-cream/35">Sekolah</p>
              <p className="font-body text-xs text-cream/65">
                {site.school} · {site.period}
              </p>
            </div>
          </div>
        }
      />

      <section className="container-editorial mt-10 md:mt-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-[10px] bg-cream px-5 py-7 text-wine-deep md:px-8 md:py-9">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-wine/15 pb-3">
                <p className="label label-wine text-[8px]">Formulir pesan</p>
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-wine/40">
                  Aman &amp; langsung ke inbox
                </p>
              </div>
              <ContactForm serverStartedAt={Date.now()} />
            </div>
          </div>

          <aside className="min-w-0 lg:col-span-4 lg:col-start-9">
            <p className="font-script text-4xl leading-none text-rose">
              Let&apos;s create something beautiful.
            </p>

            <div className="mt-8 border-t border-cream/20 pt-4">
              <p className="label mb-4 text-[8px] text-cream/35">
                Yang bisa saya bantu
              </p>
              <ul>
                {[
                  "Master of Ceremony & moderator",
                  "Monolog dan pembacaan puisi",
                  "Kepanitiaan acara sekolah",
                  "Kolaborasi belajar & public speaking",
                ].map((item, index) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-cream/12 py-3 font-body text-xs leading-snug text-cream/65"
                  >
                    <span className="font-mono text-[8px] text-rose/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border border-cream/15 bg-wine/25 p-5">
              <p className="label mb-3 text-[8px] text-cream/35">Kanal langsung</p>
              <div className="space-y-3">
                {site.email ? (
                  <a
                    href={`mailto:${site.email}`}
                    className="link-sweep flex items-center gap-3 font-body text-xs text-cream/65"
                  >
                    <MailIcon className="size-3.5 text-rose" />
                    {site.email}
                  </a>
                ) : null}
                {site.instagram ? (
                  <a
                    href={instagramHref(site.instagram)}
                    target="_blank"
                    rel="noreferrer"
                    className="link-sweep flex items-center gap-3 font-body text-xs text-cream/65"
                  >
                    <InstagramIcon className="size-3.5 text-rose" />
                    Instagram
                  </a>
                ) : null}
                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noreferrer"
                    className="link-sweep flex items-center gap-3 font-body text-xs text-cream/65"
                  >
                    <WhatsAppIcon className="size-3.5 text-rose" />
                    WhatsApp
                  </a>
                ) : null}

                {!site.email && !site.instagram && !wa ? (
                  <p className="font-body text-xs italic leading-snug text-cream/45">
                    Formulir adalah jalur tercepat. Kanal lain akan hadir di sini
                    saat sudah siap.
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-5">
              <AvailabilityBadge size={104} className="text-cream/45" />
              <p className="font-display text-xl italic leading-tight text-cream/60">
                “Setiap pesan dibaca, setiap undangan dipertimbangkan.”
              </p>
            </div>

            <Link
              href="#konten"
              className="label link-sweep mt-8 inline-flex items-center gap-2 text-[8px] text-cream/40"
            >
              Kembali ke atas
              <ArrowUpRight className="size-3.5" />
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
