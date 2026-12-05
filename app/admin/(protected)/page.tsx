import Link from "next/link";
import { ArrowUpRight, ImageIcon, InboxIcon, WorkIcon } from "@/components/ui/icons";
import { AdminPageHeader } from "@/components/admin/page-header";
import {
  getAdminMessages,
  getAdminSiteContent,
  getDashboardStats,
} from "@/lib/admin-data";
import { formatDateID } from "@/lib/utils";

export const metadata = { title: "Ringkasan" };

const quickActions = [
  {
    href: "/admin/karya/new",
    label: "Tulis karya baru",
    note: "Tambahkan dokumentasi proyek",
    icon: WorkIcon,
  },
  {
    href: "/admin/galeri",
    label: "Unggah plate",
    note: "Tambah foto ke arsip visual",
    icon: ImageIcon,
  },
  {
    href: "/admin/pesan",
    label: "Baca pesan",
    note: "Lihat undangan dan pertanyaan",
    icon: InboxIcon,
  },
];

export default async function AdminDashboardPage() {
  const [stats, site, messages] = await Promise.all([
    getDashboardStats(),
    getAdminSiteContent(),
    getAdminMessages(),
  ]);
  const recent = messages.slice(0, 4);

  return (
    <div className="space-y-8">
      <AdminPageHeader
        index="01"
        label="Ringkasan"
        title={
          <>
            Halo, <em className="text-oxblood">Bilqis.</em>
          </>
        }
        description={`${formatDateID(new Date())} — ini ringkasan terbitanmu hari ini.`}
        action={
          <Link href="/" className="btn-outline">
            Buka situs
            <ArrowUpRight className="size-4" />
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {[
          ["Karya", stats.works, "total di arsip"],
          ["Terbit", stats.published, "tampil di situs"],
          ["Plate", stats.gallery, "di galeri"],
          ["Pesan", stats.unread, "belum dibaca"],
        ].map(([label, value, note]) => (
          <div key={String(label)} className="admin-card p-4 md:p-5">
            <p className="label mb-2">{label}</p>
            <p className="font-display text-4xl leading-none tracking-tight md:text-5xl">
              {String(value).padStart(2, "0")}
            </p>
            <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-cocoa">
              {note}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="admin-card lg:col-span-7">
          <div className="flex items-center justify-between border-b border-ink/15 px-5 py-4">
            <div>
              <p className="label mb-1">Kotak masuk</p>
              <h2 className="font-display text-2xl leading-none">Pesan terbaru</h2>
            </div>
            <Link href="/admin/pesan" className="label link-sweep">
              Semua pesan
            </Link>
          </div>

          {recent.length > 0 ? (
            <ul>
              {recent.map((message) => (
                <li key={message.id} className="border-b border-ink/10 last:border-b-0">
                  <Link
                    href="/admin/pesan"
                    className="flex items-start gap-3 px-5 py-4 transition-colors hover:bg-paper-deep/40"
                  >
                    <span
                      className={`mt-1.5 size-2 shrink-0 rounded-full ${
                        message.read ? "bg-ink/20" : "bg-oxblood"
                      }`}
                      aria-label={message.read ? "Sudah dibaca" : "Belum dibaca"}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-lg leading-tight">
                          {message.name}
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-cocoa">
                          {formatDateID(message.created_at)}
                        </span>
                      </span>
                      <span className="mt-1 block truncate font-body text-sm text-cocoa">
                        {message.subject || message.message}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-5 py-10">
              <p className="font-display text-2xl leading-tight text-cocoa">
                Belum ada pesan. Kotak masuk akan terisi saat seseorang
                menghubungi lewat formulir.
              </p>
            </div>
          )}
        </section>

        <section className="space-y-4 lg:col-span-5">
          <div className="admin-card p-5">
            <p className="label mb-4">Aksi cepat</p>
            <div className="space-y-2">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="flex items-center gap-3 border border-ink/15 px-3 py-3 transition-colors hover:border-ink/40 hover:bg-paper-deep/40"
                  >
                    <span className="grid size-9 shrink-0 place-items-center border border-ink/20">
                      <Icon className="size-4 text-oxblood" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-lg leading-tight">
                        {action.label}
                      </span>
                      <span className="block font-body text-xs text-cocoa">
                        {action.note}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="admin-card p-5">
            <p className="label mb-3">Status terbitan</p>
            <div className="space-y-3 font-body text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-2">
                <span className="text-cocoa">Profil diperbarui</span>
                <span className="text-right">
                  {site ? formatDateID(site.updated_at) : "—"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-2">
                <span className="text-cocoa">Edisi</span>
                <span>01 / 2026</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-cocoa">Basis data</span>
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-olive" />
                  Terhubung
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
