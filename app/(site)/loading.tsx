export default function SiteLoading() {
  return (
    <div className="container-editorial flex min-h-[60svh] flex-col justify-center pb-20 pt-36">
      <p className="label mb-4 text-[8px] text-cream/40">Memuat edisi…</p>
      <div className="h-px w-full bg-cream/15">
        <div className="h-px w-1/3 animate-pulse bg-rose" />
      </div>
    </div>
  );
}
