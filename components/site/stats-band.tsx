export function StatsBand({
  works,
  gallery,
  experiences,
}: {
  works: number;
  gallery: number;
  experiences: number;
}) {
  const stats = [
    { value: works, label: "Karya terarsip" },
    { value: gallery, label: "Plate visual" },
    { value: experiences, label: "Kronik perjalanan" },
    { value: 1, label: "Peran ketua" },
  ];

  return (
    <section className="relative overflow-hidden border-y border-cream/10 bg-wine">
      <div className="pointer-events-none absolute -right-24 top-1/2 size-[28rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,139,139,0.16),transparent_65%)]" />
      <div className="container-editorial relative grid grid-cols-2 md:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`relative px-4 py-8 md:px-7 md:py-12 ${
              index % 2 === 0 ? "border-r border-cream/10" : ""
            } ${index < 2 ? "border-b border-cream/10 md:border-b-0" : ""} ${
              index === 2 ? "md:border-r md:border-cream/10" : ""
            }`}
          >
            <span className="absolute right-4 top-4 font-display text-sm text-rose/60">
              ✦
            </span>
            <p className="font-display text-5xl leading-none tracking-[-0.04em] text-cream md:text-7xl">
              {String(stat.value).padStart(2, "0")}
            </p>
            <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.2em] text-cream/40">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
