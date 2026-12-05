import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PlusIcon, StarIcon } from "@/components/ui/icons";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ConfirmForm } from "@/components/admin/confirm-form";
import { deleteWork, setWorkPublished } from "@/lib/actions/works";
import { getAdminWorks } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Karya" };

export default async function AdminWorksPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [works, params] = await Promise.all([getAdminWorks(), searchParams]);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        index="02"
        label="Karya"
        title="Arsip karya"
        description={`${works.length} karya tercatat. Terbitkan, sembunyikan, atau sunting dokumentasinya.`}
        action={
          <Link href="/admin/karya/new" className="btn-stamp">
            Tambah karya
            <PlusIcon className="size-4" />
          </Link>
        }
      />

      {params.saved ? (
        <p
          role="status"
          className="border border-olive/40 bg-olive/5 px-4 py-3 font-body text-sm text-olive"
        >
          Karya tersimpan dan situs sudah diperbarui.
        </p>
      ) : null}

      {works.length > 0 ? (
        <div className="admin-card divide-y divide-ink/10">
          {works.map((work, index) => (
            <div
              key={work.id}
              className="grid gap-4 p-4 md:grid-cols-[5.5rem_minmax(0,1fr)_auto] md:items-center"
            >
              <div className="relative aspect-[4/5] w-20 overflow-hidden border border-ink/20 bg-paper-deep">
                {work.cover_url ? (
                  <Image
                    src={work.cover_url}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_30%,#f8f1e6,#d9c8ac)]">
                    <span className="font-display text-3xl text-ink/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] ${
                      work.published
                        ? "border-olive/40 bg-olive/10 text-olive"
                        : "border-ink/20 bg-ink/5 text-cocoa"
                    }`}
                  >
                    {work.published ? "Terbit" : "Draf"}
                  </span>
                  {work.featured ? (
                    <span className="flex items-center gap-1 border border-caramel/40 bg-caramel/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-caramel">
                      <StarIcon className="size-2.5" />
                      Pilihan
                    </span>
                  ) : null}
                  <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-cocoa">
                    {work.category}
                    {work.year ? ` · ${work.year}` : ""} · urutan {work.sort_order}
                  </span>
                </div>

                <h3 className="mt-1.5 truncate font-display text-xl leading-tight tracking-tight">
                  {work.title}
                </h3>
                <p className="mt-0.5 truncate font-mono text-[9px] text-cocoa">
                  /karya/{work.slug}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/admin/karya/${work.id}`}
                  className="btn-outline px-3 py-2 text-[9px]"
                >
                  Sunting
                </Link>
                <form action={setWorkPublished.bind(null, work.id, !work.published)}>
                  <button
                    type="submit"
                    className="border border-ink/20 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors hover:border-ink hover:bg-paper-deep"
                  >
                    {work.published ? "Jadikan draf" : "Terbitkan"}
                  </button>
                </form>
                <ConfirmForm
                  action={deleteWork.bind(null, work.id)}
                  message={`Hapus "${work.title}"? Tindakan ini tidak bisa dibatalkan.`}
                >
                  <button
                    type="submit"
                    className="border border-oxblood/30 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-oxblood transition-colors hover:bg-oxblood hover:text-paper-light"
                  >
                    Hapus
                  </button>
                </ConfirmForm>
                <Link
                  href={`/karya/${work.slug}`}
                  className="grid size-8 place-items-center border border-ink/20 text-ink/60 hover:text-ink"
                  aria-label={`Lihat ${work.title}`}
                >
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="admin-card p-10">
          <p className="label mb-3">Arsip — kosong</p>
          <p className="max-w-lg font-display text-3xl leading-tight">
            Belum ada karya. Mulai dari satu halaman yang paling ingin kamu
            bagikan.
          </p>
          <Link href="/admin/karya/new" className="btn-stamp mt-6">
            Tulis karya pertama
            <PlusIcon className="size-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
