import type { Skill } from "@/lib/types";

const fallback = [
  "Public Speaking",
  "Monolog & Puisi",
  "Leadership",
  "Report Writing",
  "Bahasa Inggris",
];

export function SkillMarquee({ skills }: { skills: Skill[] }) {
  const labels =
    skills.length > 0 ? skills.map((skill) => skill.label) : fallback;
  const row = [...labels, ...labels];

  return (
    <div className="marquee relative my-8 overflow-hidden border-y border-cream/10 bg-wine py-3 md:my-12 md:py-4">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#3b0a12,transparent_12%,transparent_88%,#3b0a12)]" />
      <div className="marquee-track relative">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {row.map((label, index) => (
              <span
                key={`${copy}-${label}-${index}`}
                className="flex items-center whitespace-nowrap"
              >
                <span className="px-5 font-display text-2xl italic tracking-tight text-cream/80 md:px-8 md:text-4xl">
                  {label}
                </span>
                <span className="text-rose" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
