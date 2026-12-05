import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, InboxIcon, MailIcon } from "@/components/ui/icons";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ConfirmForm } from "@/components/admin/confirm-form";
import { deleteMessage, markMessageRead } from "@/lib/actions/messages";
import { getAdminMessages } from "@/lib/admin-data";
import { formatDateID } from "@/lib/utils";

export const metadata: Metadata = { title: "Pesan" };

export default async function AdminMessagesPage() {
  const messages = await getAdminMessages();
  const unread = messages.filter((message) => !message.read).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        index="05"
        label="Pesan"
        title="Kotak masuk"
        description={`${messages.length} pesan tercatat, ${unread} belum dibaca. Balas lewat email atau tandai setelah selesai.`}
        action={
          <Link href="/kontak" className="btn-outline">
            Formulir kontak
            <ArrowUpRight className="size-4" />
          </Link>
        }
      />

      {messages.length > 0 ? (
        <div className="space-y-3">
          {messages.map((message) => (
            <article
              key={message.id}
              className={`admin-card ${
                message.read ? "" : "border-oxblood/45 bg-paper-light"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/15 p-4">
                <div className="min-w-0">
                  <p className="label mb-1.5 flex items-center gap-2">
                    <span
                      className={`size-1.5 rounded-full ${
                        message.read ? "bg-ink/20" : "bg-oxblood"
                      }`}
                    />
                    {message.read ? "Dibaca" : "Belum dibaca"} ·{" "}
                    {formatDateID(message.created_at)}
                  </p>
                  <h2 className="font-display text-2xl leading-tight tracking-tight">
                    {message.subject || "Tanpa subjek"}
                  </h2>
                  <p className="mt-1 font-body text-sm text-cocoa">
                    {message.name} ·{" "}
                    <a
                      href={`mailto:${message.email}`}
                      className="link-sweep text-ink"
                    >
                      {message.email}
                    </a>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <form action={markMessageRead.bind(null, message.id, !message.read)}>
                    <button
                      type="submit"
                      className="border border-ink/20 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors hover:border-ink hover:bg-paper-deep"
                    >
                      {message.read ? "Tandai belum dibaca" : "Tandai dibaca"}
                    </button>
                  </form>
                  <ConfirmForm
                    action={deleteMessage.bind(null, message.id)}
                    message={`Hapus pesan dari ${message.name}?`}
                  >
                    <button
                      type="submit"
                      className="border border-oxblood/30 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-oxblood transition-colors hover:bg-oxblood hover:text-paper-light"
                    >
                      Hapus
                    </button>
                  </ConfirmForm>
                </div>
              </div>

              <p className="whitespace-pre-line px-4 py-4 font-body text-base leading-relaxed text-ink/90">
                {message.message}
              </p>

              <div className="flex items-center justify-between gap-3 border-t border-ink/15 px-4 py-3">
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-cocoa">
                  ID {message.id.slice(0, 8)}
                </span>
                <a
                  href={`mailto:${message.email}?subject=${encodeURIComponent(
                    `Re: ${message.subject || "Pesan dari situs"}`,
                  )}`}
                  className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-oxblood hover:text-ink"
                >
                  <MailIcon className="size-3.5" />
                  Balas via email
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="admin-card p-10">
          <InboxIcon className="size-8 text-oxblood" />
          <p className="label mb-3 mt-5">Kotak masuk — kosong</p>
          <p className="max-w-lg font-display text-3xl leading-tight">
            Belum ada pesan. Saat seseorang mengisi formulir kontak, pesannya
            akan muncul di sini.
          </p>
          <Link href="/kontak" className="btn-outline mt-6">
            Lihat formulir publik
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
