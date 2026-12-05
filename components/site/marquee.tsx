import type { Skill } from "@/lib/types";

const fallbackSkills: Skill[] = [
  { label: "Public Speaking" },
  { label: "Master of Ceremony" },
  { label: "Monolog & Puisi" },
  { label: "Kepemimpinan" },
  { label: "Laporan Pertanggungjawaban" },
  { label: "Bahasa Inggris" },
];

export function Marquee({ skills }: { skills: Skill[] }) {
  const items = skills.length > 0 ? skills : fallbackSkills;
  const row = [...items, ...items];

  return (
    <div className="marquee relative z-10 -mx-[1vw] w-[102vw] -rotate-[1.1deg] overflow-hidden border-y border-ink/40 bg-ink py-3 text-paper-light md:py-4">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {row.map((skill, index) => (
              <span key={`${copy}-${skill.label}-${index}`} className="flex items-center">
                <span className="whitespace-nowrap px-5 font-display text-2xl italic tracking-tight md:px-8 md:text-4xl">
                  {skill.label}
                </span>
                <span className="text-caramel" aria-hidden="true">
                  ✳
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
