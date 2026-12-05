import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/ui/icons";
import { getWorkBySlug, getWorks } from "@/lib/data";
import { splitParagraphs } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateStaticParams() {
  const works = await getWorks();
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);

  if (!work) return { title: "Karya tidak ditemukan" };

  return {
    title: work.title,
    description: work.excerpt ?? undefined,
    alternates: { canonical: `/karya/${work.slug}` },
    openGraph: {
      title: work.title,
      description: work.excerpt ?? undefined,
      images: work.cover_url ? [{ url: work.cover_url }] : undefined,
    },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [work, works] = await Promise.all([getWorkBySlug(slug), getWorks()]);

  if (!work) notFound();

  const index = Math.max(
    0,
    works.findIndex((item) => item.id === work.id),
  );
  const next = works[(index + 1) % works.length];
  const paragraphs = splitParagraphs(work.description);
  const [firstParagraph, ...rest] = paragraphs;

  return (
    <>
      <article className="container-editorial pt-4 md:pt-6">
        <div className="rule flex items-center justify-between gap-4 py-3">
          <Link href="/karya" className="label link-sweep inline-flex items-center gap-2">
            ← Arsip karya
          </Link>
          <span className="label">
            Karya {String(index + 1).padStart(2, "0")} /{" "}
            {String(works.length).padStart(2, "0")}
          </span>
        </div>

        <header className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="label mb-4 text-oxblood">
              {work.category}
              {work.year ? ` — ${work.year}` : ""}
            </p>
            <h1 className="display-page max-w-5xl break-words">{work.title}</h1>
          </div>
          <div className="md:col-span-4 md:pb-2">
            {work.excerpt ? (
              <p className="max-w-md font-body text-lg leading-relaxed text-cocoa md:text-xl">
                {work.excerpt}
              </p>
            ) : null}
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden border border-ink/25 bg-paper-deep md:mt-14">
          {work.cover_url ? (
            <Image
              src={work.cover_url}
              alt={work.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,#f8f1e6_0%,#e8dcc7_58%,#d9c8ac_100%)]">
              <span
                aria-hidden="true"
                className="absolute -right-4 top-1/2 -translate-y-1/2 select-none font-display text-[clamp(14rem,34vw,32rem)] leading-none tracking-[-0.08em] text-ink/[0.06]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <svg
                viewBox="0 0 1200 675"
                className="absolute inset-0 h-full w-full text-cocoa/35"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                aria-hidden="true"
              >
                <circle cx="930" cy="180" r="230" strokeDasharray="1 10" />
                <circle cx="930" cy="180" r="160" />
                <path d="M40 560C210 430 360 520 520 400s310-110 620-20" />
                <path d="M40 590C210 460 360 550 520 430s310-110 620-20" />
              </svg>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-10">
                <div>
                  <p className="label mb-2 text-oxblood">
                    Plate {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="max-w-2xl font-display text-[clamp(1.8rem,4vw,3.6rem)] leading-[0.95] tracking-tight">
                    {work.title}
                  </p>
                </div>
                <p className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-cocoa md:block">
                  The Bilqis Review
                </p>
              </div>
            </div>
          )}

          <div className="absolute left-4 top-4">
            <span className="bg-paper-light/90 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.2em]">
              {work.category} — {work.year ?? "Arsip"}
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <aside className="md:col-span-3">
            <dl className="border-t border-ink/30">
              <div className="border-b border-ink/20 py-3">
                <dt className="label mb-1">Kategori</dt>
                <dd className="font-body text-base">{work.category}</dd>
              </div>
              <div className="border-b border-ink/20 py-3">
                <dt className="label mb-1">Tahun</dt>
                <dd className="font-body text-base">{work.year ?? "—"}</dd>
              </div>
              <div className="border-b border-ink/20 py-3">
                <dt className="label mb-1">Status</dt>
                <dd className="font-body text-base">
                  {work.featured ? "Pilihan editor" : "Arsip"}
                </dd>
              </div>
            </dl>
            <Link href="/karya" className="btn-outline mt-6 w-full justify-center">
              Kembali ke arsip
            </Link>
          </aside>

          <div className="md:col-span-7 md:col-start-5">
            {firstParagraph ? (
              <p className="dropcap prose-editorial">{firstParagraph}</p>
            ) : null}
            {rest.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex} className="prose-editorial mt-6">
                {paragraph}
              </p>
            ))}

            {work.gallery_urls.length > 0 ? (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {work.gallery_urls.map((url, galleryIndex) => (
                  <figure key={url}>
                    <div className="relative aspect-[4/5] overflow-hidden border border-ink/20 bg-paper-deep">
                      <Image
                        src={url}
                        alt={`${work.title} — plate ${galleryIndex + 1}`}
                        fill
                        sizes="(min-width: 768px) 35vw, 90vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 flex items-center justify-between gap-3 border-t border-ink/20 pt-2">
                      <span className="label">Plate {String(galleryIndex + 1).padStart(2, "0")}</span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-cocoa">
                        {work.title}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </article>

      {next ? (
        <section className="container-editorial mt-20 border-t border-ink/25 pt-6 md:mt-28">
          <p className="label mb-4">Karya berikutnya</p>
          <Link
            href={`/karya/${next.slug}`}
            className="group flex items-end justify-between gap-6"
          >
            <div>
              <p className="label mb-2 text-oxblood">
                {next.category}
                {next.year ? ` — ${next.year}` : ""}
              </p>
              <h2 className="display-section max-w-4xl transition-colors duration-300 group-hover:text-oxblood">
                {next.title}
              </h2>
            </div>
            <ArrowUpRight className="mb-2 size-8 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:size-10" />
          </Link>
        </section>
      ) : null}

      <section className="container-editorial mt-16 flex flex-col gap-5 border-t border-ink/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-2xl italic leading-tight text-cocoa">
          Punya ruang untuk proyek berikutnya?
        </p>
        <Link href="/kontak" className="btn-stamp">
          Bicara dengan Bilqis
          <ArrowUpRight className="size-4" />
        </Link>
      </section>
    </>
  );
}
