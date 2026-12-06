import type { Metadata } from "next";
import {
  ArrowUpRight,
  InstagramIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { ContactForm } from "@/components/site/contact-form";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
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

  const channels = [
    site.email
      ? { href: `mailto:${site.email}`, label: site.email, icon: MailIcon, external: false }
      : null,
    site.instagram
      ? { href: instagramHref(site.instagram), label: "Instagram", icon: InstagramIcon, external: true }
      : null,
    wa ? { href: wa, label: "WhatsApp", icon: WhatsAppIcon, external: true } : null,
  ].filter(Boolean) as Array<{
    href: string;
    label: string;
    icon: typeof MailIcon;
    external: boolean;
  }>;

  return (
    <div className="pb-24 md:pb-32">
      <PageHeader
        index="04"
        label="Kontak"
        page="Ayo bicara — 2026"
        title={
          <>
            Mari <span className="serif-i text-stage">bercerita.</span>
          </>
        }
        lead={site.availability}
        aside={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <dt className="eyebrow text-night/45">Balasan</dt>
              <dd className="mt-1 font-semibold">1–2 hari</dd>
            </div>
            <div>
              <dt className="eyebrow text-night/45">Lokasi</dt>
              <dd className="mt-1 font-semibold">{site.location}</dd>
            </div>
            <div className="col-span-2">
              <dt className="eyebrow text-night/45">Sekolah</dt>
              <dd className="mt-1 font-semibold">
                {site.school} · {site.period}
              </dd>
            </div>
          </dl>
        }
      />

      <section className="shell mt-14 md:mt-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <Reveal className="min-w-0 lg:col-span-7">
            <div data-tilt data-tilt-max="2" data-sway="0.4" data-lift="12" className="notebook rounded-[1.2rem] py-6 pl-[4.4rem] pr-6 shadow-[0_40px_80px_-40px_rgba(15,27,61,0.6)] md:py-10 md:pl-20 md:pr-10">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <p className="font-display text-3xl">Tulis pesan <span className="hand text-flare">untuk menara kontrol</span></p>
                <p className="chip bg-bone-2 text-night/70">Aman · langsung ke inbox</p>
              </div>
              <ContactForm serverStartedAt={Date.now()} />
            </div>
          </Reveal>

          <Reveal stagger={0.08} as="aside" className="min-w-0 space-y-5 lg:col-span-5">
            <div data-reveal><div data-tilt="glare" className="rounded-[2rem] bg-night p-6 text-bone md:p-8">
              <p className="eyebrow text-bone/50">Yang bisa saya bantu</p>
              <ul className="mt-5">
                {[
                  "Master of Ceremony & moderator",
                  "Monolog dan pembacaan puisi",
                  "Kepanitiaan acara sekolah",
                  "Kolaborasi belajar & public speaking",
                ].map((item, index) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 border-b border-bone/12 py-3 text-lg last:border-0"
                  >
                    <span className="font-mono text-xs text-acid">0{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div></div>

            <div data-reveal><div data-tilt="glare" data-tilt-max="6" className="rounded-[2rem] bg-acid p-6 md:p-8">
              <p className="eyebrow text-night/60">Kanal langsung</p>
              {channels.length > 0 ? (
                <ul className="mt-4 space-y-2">
                  {channels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <li key={channel.href}>
                        <a
                          href={channel.href}
                          target={channel.external ? "_blank" : undefined}
                          rel={channel.external ? "noreferrer" : undefined}
                          data-magnetic="0.12"
                          className="group flex items-center justify-between gap-3 rounded-full bg-night/5 px-4 py-3 transition-colors hover:bg-night hover:text-bone"
                        >
                          <span className="flex items-center gap-3 font-semibold">
                            <Icon className="size-4" />
                            {channel.label}
                          </span>
                          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-lg leading-snug">
                  Formulir adalah jalur tercepat. Kanal lain akan hadir di sini
                  saat sudah siap.
                </p>
              )}
            </div></div>

            <div data-reveal><div data-tilt="glare" data-tilt-max="14" className="rounded-[2rem] bg-stage p-6 text-bone md:p-8">
              <p className="serif-i text-3xl leading-tight md:text-4xl">
                “Setiap pesan dibaca, setiap undangan dipertimbangkan.”
              </p>
              <p className="eyebrow mt-5 text-bone/60">— Bilqis</p>
            </div></div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
