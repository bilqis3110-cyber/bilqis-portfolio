import type { Skill } from "@/lib/types";
import { ServiceArt } from "@/components/site/service-art";

const fallback: Skill[] = [
  {
    label: "Public Speaking",
    note: "Membawakan acara dengan alur yang jelas, tenang, dan hidup.",
  },
  {
    label: "Monolog & Puisi",
    note: "Menghidupkan teks di atas panggung lewat suara, jeda, dan kehadiran.",
  },
  {
    label: "Leadership",
    note: "Memimpin Pramuka, kelas, dan kepanitiaan dengan tanggung jawab.",
  },
  {
    label: "Report Writing",
    note: "Merapikan data dan menutup program dengan pertanggungjawaban jujur.",
  },
];

const kinds = ["speaking", "performance", "leadership", "report"] as const;

function kindFor(label: string, index: number) {
  const value = label.toLowerCase();
  if (value.includes("speak") || value.includes("mc")) return "speaking";
  if (
    value.includes("monolog") ||
    value.includes("puisi") ||
    value.includes("perform")
  ) {
    return "performance";
  }
  if (
    value.includes("pemimpin") ||
    value.includes("organisasi") ||
    value.includes("lead")
  ) {
    return "leadership";
  }
  if (
    value.includes("laporan") ||
    value.includes("report") ||
    value.includes("administr")
  ) {
    return "report";
  }
  return kinds[index % kinds.length];
}

export function Services({ skills }: { skills: Skill[] }) {
  const services = (skills.length >= 4 ? skills.slice(0, 4) : fallback).map(
    (skill, index) => ({ ...skill, kind: kindFor(skill.label, index) }),
  );

  return (
    <section className="container-editorial relative z-30 -mt-8 md:-mt-14">
      <div className="grid overflow-hidden rounded-[10px] border border-wine/10 bg-cream text-wine-deep shadow-[0_30px_80px_rgba(0,0,0,0.28)] md:grid-cols-[0.85fr_repeat(4,1fr)]">
        <div className="flex flex-col justify-between border-b border-wine/15 p-5 md:border-b-0 md:border-r md:p-7">
          <div>
            <p className="label label-wine text-[8px]">What</p>
            <h2 className="mt-1 font-display text-4xl leading-none tracking-tight md:text-5xl">
              I Do
            </h2>
            <span className="mt-4 block font-display text-2xl text-wine/50">✦</span>
          </div>
          <p className="mt-6 max-w-[12rem] font-body text-[11px] leading-relaxed text-wine/55">
            Empat hal yang paling sering saya kerjakan — dari panggung sampai
            meja kerja.
          </p>
        </div>

        {services.map((service, index) => (
          <article
            key={service.label}
            className="border-b border-wine/15 p-4 last:border-b-0 md:border-b-0 md:border-r md:p-5 md:last:border-r-0"
          >
            <ServiceArt kind={service.kind} />
            <p className="mt-4 font-display text-lg leading-tight tracking-tight md:text-xl">
              {service.label}
            </p>
            {service.note ? (
              <p className="mt-2 line-clamp-4 font-body text-[11px] leading-relaxed text-wine/55">
                {service.note}
              </p>
            ) : null}
            <p className="mt-5 font-mono text-[9px] tracking-[0.18em] text-wine/45">
              {String(index + 1).padStart(2, "0")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
