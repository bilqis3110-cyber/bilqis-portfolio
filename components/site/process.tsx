import {
  CheckIcon,
  EyeIcon,
  PencilIcon,
  StarIcon,
  WorkIcon,
} from "@/components/ui/icons";

const steps = [
  {
    title: "Pahami",
    note: "Mendengarkan tujuan, audiens, dan konteks acara.",
    icon: EyeIcon,
  },
  {
    title: "Susun",
    note: "Menyusun alur, naskah, dan rencana yang jelas.",
    icon: WorkIcon,
  },
  {
    title: "Latih",
    note: "Menguji tempo, suara, dan detail sampai siap.",
    icon: PencilIcon,
  },
  {
    title: "Tampil",
    note: "Hadir dengan tenang, hangat, dan bertanggung jawab.",
    icon: StarIcon,
  },
  {
    title: "Evaluasi",
    note: "Menutup dengan catatan, umpan balik, dan perbaikan.",
    icon: CheckIcon,
  },
];

export function Process() {
  return (
    <section className="container-editorial py-20 md:py-28" aria-labelledby="process-title">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-3">
          <p className="label mb-4 text-[8px] text-cream/40">03 — My Process</p>
          <h2 id="process-title" className="display-section text-cream">
            My
            <br />
            <em className="text-rose">Process</em>
          </h2>
          <p className="mt-5 max-w-[15rem] font-body text-sm leading-relaxed text-cream/50">
            Pendekatan yang saya pakai dari ide pertama sampai penutupan
            tanggung jawab.
          </p>
          <span className="mt-5 block font-display text-2xl text-rose/70">✦</span>
        </div>

        <div className="relative md:col-span-9">
          <div className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px bg-cream/15 md:block" />
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-5 md:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative">
                  <div className="relative z-10 mb-5 grid size-12 place-items-center rounded-full border border-cream/25 bg-wine-deep text-cream">
                    <Icon className="size-4" />
                  </div>
                  <p className="font-mono text-[8px] tracking-[0.2em] text-rose/80">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-2xl leading-none tracking-tight text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[11rem] font-body text-[11px] leading-relaxed text-cream/45">
                    {step.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
