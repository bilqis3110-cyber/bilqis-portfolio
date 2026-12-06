export default function SiteLoading() {
  return (
    <div className="shell flex min-h-[70svh] flex-col justify-center pb-20 pt-36">
      <p className="eyebrow mb-4 text-night/55">Memuat…</p>
      <div className="h-1 w-full overflow-hidden rounded-full bg-night/10">
        <div className="h-full w-1/3 animate-pulse rounded-full bg-stage" />
      </div>
    </div>
  );
}
