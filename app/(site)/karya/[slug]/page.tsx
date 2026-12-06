import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/ui/icons";
import { Depth } from "@/components/site/depth";
import { Reveal } from "@/components/site/reveal";
import { SplitReveal } from "@/components/site/split-reveal";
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
      <article className="shell pt-32 md:pt-40">
        <div className="eyebrow flex items-center justify-between gap-4 border-b border-night/15 pb-3 text-night/55">
          <Link href="/karya" className="link-sweep">
            ← Semua karya
          </Link>
          <span>
            Karya {String(index + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}
          </span>
        </div>

        <header className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-9">
            <p className="chip bg-acid text-night">
              {work.category} · {work.year ?? "Arsip"}
            </p>
            <SplitReveal
              as="h1"
              immediate
              className={cn(
                "display-xl mt-6 max-w-5xl break-words",
                work.title.length > 28
                  ? "!text-[clamp(2.6rem,6.4vw,6.6rem)]"
                  : "!text-[clamp(3rem,10vw,10rem)]",
              )}
            >
              {work.title}
            </SplitReveal>
          </div>
          <div className="md:col-span-3 md:pb-2">
            {work.excerpt ? (
              <p className="lede text-night/70">{work.excerpt}</p>
            ) : null}
          </div>
        </header>

        <Reveal className="mt-10 md:mt-14">
          <div data-tilt="glare" data-tilt-max="4" data-sway="0.5" data-lift="24" className="relative aspect-[16/10] overflow-hidden rounded-[1.8rem] md:aspect-[16/8]">
            <div data-parallax="6" className="absolute inset-0">
              <WorkCover work={work} index={index} detail priority sizes="100vw" />
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-3">
            <dl className="grid grid-cols-3 gap-4 rounded-[1.4rem] bg-bone-2 p-5 lg:grid-cols-1">
              <div>
                <dt className="eyebrow text-night/45">Kategori</dt>
                <dd className="mt-1 font-semibold">{work.category}</dd>
              </div>
              <div>
                <dt className="eyebrow text-night/45">Tahun</dt>
                <dd className="mt-1 font-semibold">{work.year ?? "—"}</dd>
              </div>
              <div>
                <dt className="eyebrow text-night/45">Status</dt>
                <dd className="mt-1 font-semibold">
                  {work.featured ? "Pilihan" : "Arsip"}
                </dd>
              </div>
            </dl>
          </aside>

          <div className="lg:col-span-7 lg:col-start-5">
            <Reveal stagger={0.08} className="prose-site">
              {firstParagraph ? (
                <p data-reveal className="text-xl leading-relaxed text-night md:text-2xl">
                  {firstParagraph}
                </p>
              ) : null}
              {rest.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} data-reveal>
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {work.gallery_urls.length > 0 ? (
              <Reveal stagger={0.1} className="mt-12 grid gap-5 sm:grid-cols-2">
                {work.gallery_urls.map((url, galleryIndex) => (
                  <figure key={url} data-reveal>
                    <div data-tilt="glare" data-tilt-max="12" className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-bone-2">
                      <div data-parallax="8" className="absolute inset-0">
                        <Image
                          src={url}
                          alt={`${work.title} — foto ${galleryIndex + 1}`}
                          fill
                          sizes="(min-width: 768px) 35vw, 90vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <figcaption className="eyebrow mt-2 text-night/45">
                      Foto {String(galleryIndex + 1).padStart(2, "0")}
                    </figcaption>
                  </figure>
                ))}
              </Reveal>
            ) : null}
          </div>
        </div>
      </article>

      {next ? (
        <Depth tilt={14}>
        <section className="mx-3 mt-24 rounded-[2rem] bg-night py-16 text-bone shadow-[0_50px_90px_-40px_rgba(15,27,61,0.75)] md:mx-6 md:mt-32 md:rounded-[2.6rem] md:py-24">
          <Link
            href={`/karya/${next.slug}`}
            className="shell group block"
            data-cursor="Lanjut"
          >
            <p className="eyebrow text-bone/50">Karya berikutnya →</p>
            <div className="mt-6 flex items-end justify-between gap-6">
              <div className="min-w-0">
                <p className="eyebrow mb-3 text-acid">
                  {next.category}
                  {next.year ? ` · ${next.year}` : ""}
                </p>
                <h2 className="font-display max-w-5xl break-words text-[clamp(2.6rem,8vw,8rem)] leading-[0.9] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4">
                  {next.title}
                </h2>
              </div>
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-acid text-night transition-transform duration-500 group-hover:rotate-45 md:size-24">
                <ArrowUpRight className="size-6 md:size-8" />
              </span>
            </div>
          </Link>
        </section>
        </Depth>
      ) : null}
    </>
  );
}
