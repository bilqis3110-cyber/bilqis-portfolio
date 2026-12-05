import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/ui/icons";
import { WorkCover } from "@/components/site/work-cover";
import { getWorkBySlug, getWorks } from "@/lib/data";
import { splitParagraphs } from "@/lib/utils";
import { cn } from "@/lib/utils";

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
      <article className="container-editorial pt-32 md:pt-40">
        <div className="flex items-center justify-between gap-4 border-b border-cream/15 pb-3">
          <Link href="/karya" className="label link-sweep inline-flex items-center gap-2 text-[8px] text-cream/50">
            ← Selected work
          </Link>
          <span className="label text-[8px] text-cream/40">
            {work.category} — {work.year ?? "Arsip"}
          </span>
        </div>

        <header className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="label mb-4 text-[8px] text-rose/80">
              Karya {String(index + 1).padStart(2, "0")} /{" "}
              {String(works.length).padStart(2, "0")}
            </p>
            <h1
              className={cn(
                "display-page max-w-5xl break-words text-cream",
                work.title.length > 28
                  ? "text-[clamp(2rem,5vw,5.5rem)]"
                  : "text-[clamp(2.2rem,8vw,9rem)]",
              )}
            >
              {work.title}
            </h1>
          </div>
          <div className="md:col-span-4 md:pb-2">
            {work.excerpt ? (
              <p className="max-w-md font-body text-sm leading-relaxed text-cream/50 md:text-base">
                {work.excerpt}
              </p>
            ) : null}
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden border border-cream/15 bg-wine md:mt-14">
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
            <WorkCover work={work} index={index} detail priority />
          )}
          <div className="absolute left-4 top-4 z-10">
            <span className="border border-cream/25 bg-wine-deep/45 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.18em] text-cream/75 backdrop-blur-sm">
              Plate {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:col-span-3">
            <dl className="border-t border-cream/20">
              <div className="border-b border-cream/12 py-3">
                <dt className="label mb-1 text-[8px] text-cream/35">Kategori</dt>
                <dd className="font-body text-sm text-cream/70">{work.category}</dd>
              </div>
              <div className="border-b border-cream/12 py-3">
                <dt className="label mb-1 text-[8px] text-cream/35">Tahun</dt>
                <dd className="font-body text-sm text-cream/70">{work.year ?? "—"}</dd>
              </div>
              <div className="border-b border-cream/12 py-3">
                <dt className="label mb-1 text-[8px] text-cream/35">Status</dt>
                <dd className="font-body text-sm text-cream/70">
                  {work.featured ? "Pilihan editor" : "Arsip"}
                </dd>
              </div>
            </dl>
            <Link href="/karya" className="btn-outline-cream mt-6 w-full justify-center">
              Kembali ke arsip
            </Link>
          </aside>

          <div className="lg:col-span-7 lg:col-start-5">
            {firstParagraph ? (
              <p className="dropcap-dark prose-editorial-dark">{firstParagraph}</p>
            ) : null}
            {rest.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex} className="prose-editorial-dark mt-5">
                {paragraph}
              </p>
            ))}

            {work.gallery_urls.length > 0 ? (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {work.gallery_urls.map((url, galleryIndex) => (
                  <figure key={url}>
                    <div className="relative aspect-[4/5] overflow-hidden border border-cream/15 bg-wine">
                      <Image
                        src={url}
                        alt={`${work.title} — plate ${galleryIndex + 1}`}
                        fill
                        sizes="(min-width: 768px) 35vw, 90vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 flex items-center justify-between gap-3 border-t border-cream/12 pt-2">
                      <span className="label text-[7px] text-cream/35">
                        Plate {String(galleryIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-cream/30">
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
        <section className="container-editorial mt-20 border-t border-cream/15 pt-6 md:mt-28">
          <p className="label mb-4 text-[8px] text-cream/35">Karya berikutnya</p>
          <Link
            href={`/karya/${next.slug}`}
            className="group flex items-end justify-between gap-6"
          >
            <div className="min-w-0">
              <p className="label mb-2 text-[8px] text-rose/75">
                {next.category}
                {next.year ? ` — ${next.year}` : ""}
              </p>
              <h2 className="display-section max-w-4xl break-words text-cream transition-colors duration-300 group-hover:text-rose">
                {next.title}
              </h2>
            </div>
            <ArrowUpRight className="mb-2 size-7 shrink-0 text-cream/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:size-9" />
          </Link>
        </section>
      ) : null}

      <section className="container-editorial mt-16 flex flex-col gap-5 border-t border-cream/12 pb-16 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-2xl italic leading-tight text-cream/55">
          Punya ruang untuk proyek berikutnya?
        </p>
        <Link href="/kontak" className="btn-cream">
          Bicara dengan Bilqis
          <ArrowUpRight className="size-3.5" />
        </Link>
      </section>
    </>
  );
}
