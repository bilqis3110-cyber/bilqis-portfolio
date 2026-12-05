export default function SiteLoading() {
  return (
    <div className="container-editorial flex min-h-[60svh] flex-col justify-center py-20">
      <p className="label mb-4">Memuat edisi…</p>
      <div className="h-px w-full bg-ink/15">
        <div className="h-px w-1/3 animate-pulse bg-oxblood" />
      </div>
    </div>
  );
}
