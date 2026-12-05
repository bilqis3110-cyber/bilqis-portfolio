import type { Metadata } from "next";
import {
  ArrowUpRight,
  InstagramIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { ContactForm } from "@/components/site/contact-form";
import { PageHeader } from "@/components/site/page-header";
import { Seal } from "@/components/ui/seal";
import { getSiteContent } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Bilqis Keysa Abiyana untuk undangan MC, kolaborasi pertunjukan, kepanitiaan, atau percakapan.",
  alternates: { canonical: "/kontak" },
};

function instagramHref(value: string) {
  if (/^https?:\/\//.test(value)) return value;
  return `https://instagram.com/${value.replace(/^@/, "")}`;
}

function whatsappHref(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 ? `https://wa.me/${digits}` : null;
}

export default async function KontakPage() {
  const site = await getSiteContent();
  const wa = site.whatsapp ? whatsappHref(site.whatsapp) : null;

  return (
    <div className="pb-8">
      <PageHeader
        index="05"
        label="Surat & Undangan"
        page="05"
        title={
          <>
            Mari
            <br />
            <em className="text-oxblood">bercerita.</em>
          </>
        }
        lead={site.availability}
        aside={
          <div className="space-y-5 border-t border-ink/20 pt-4">
            <div>
              <p className="label mb-1">Balasan</p>
              <p className="font-body text-base">1–2 hari</p>
            </div>
            <div>
              <p className="label mb-1">Lokasi</p>
              <p className="font-body text-base">{site.location}</p>
            </div>
            <div>
              <p className="label mb-1">Sekolah</p>
              <p className="font-body text-base">
                {site.school} · {site.period}
              </p>
            </div>
          </div>
        }
      />

      <section className="container-editorial mt-12 md:mt-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <div className="mb-8 flex items-center justify-between gap-4 border-b border-ink/20 pb-3">
              <p className="label">Formulir pesan</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-cocoa">
                Aman & langsung ke inbox
              </p>
            </div>
            <ContactForm startedAt={Date.now()} />
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <div className="border-t border-ink/25 pt-4">
              <p className="label mb-4">Yang bisa saya bantu</p>
              <ul className="space-y-3">
                {[
                  "Master of Ceremony & moderator",
                  "Monolog dan pembacaan puisi",
                  "Kepanitiaan acara sekolah",
                  "Kolaborasi belajar & public speaking",
                ].map((item, index) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-ink/15 pb-3 font-body text-base leading-snug"
                  >
                    <span className="font-mono text-[10px] text-oxblood">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border border-ink/20 bg-paper-light p-5">
              <p className="label mb-3">Kanal langsung</p>
              <div className="space-y-3">
                {site.email ? (
                  <a
                    href={`mailto:${site.email}`}
                    className="link-sweep flex items-center gap-3 font-body text-base"
                  >
                    <MailIcon className="size-4 text-oxblood" />
                    {site.email}
                  </a>
                ) : null}
                {site.instagram ? (
                  <a
                    href={instagramHref(site.instagram)}
                    target="_blank"
                    rel="noreferrer"
                    className="link-sweep flex items-center gap-3 font-body text-base"
                  >
                    <InstagramIcon className="size-4 text-oxblood" />
                    Instagram
                  </a>
                ) : null}
                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noreferrer"
                    className="link-sweep flex items-center gap-3 font-body text-base"
                  >
                    <WhatsAppIcon className="size-4 text-oxblood" />
                    WhatsApp
                  </a>
                ) : null}

                {!site.email && !site.instagram && !wa ? (
                  <p className="font-body text-sm italic leading-snug text-cocoa">
                    Formulir adalah jalur tercepat. Kanal lain akan hadir di sini
                    saat sudah siap.
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-5">
              <Seal size={108} />
              <p className="font-display text-2xl italic leading-tight text-cocoa">
                “Setiap pesan dibaca, setiap undangan dipertimbangkan.”
              </p>
            </div>

            <a
              href="#konten"
              className="label link-sweep mt-8 inline-flex items-center gap-2"
            >
              Kembali ke atas
              <ArrowUpRight className="size-3.5" />
            </a>
          </aside>
        </div>
      </section>
    </div>
  );
}
