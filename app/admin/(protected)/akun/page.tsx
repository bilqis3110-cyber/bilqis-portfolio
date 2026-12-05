import type { Metadata } from "next";
import { LogOutIcon } from "@/components/ui/icons";
import { AccountForm } from "@/components/admin/account-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { signOut } from "@/lib/actions/auth";
import { requireUser } from "@/lib/auth";
import { formatDateID } from "@/lib/utils";

export const metadata: Metadata = { title: "Akun" };

export default async function AdminAccountPage() {
  const { user } = await requireUser();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        index="06"
        label="Akun"
        title="Keamanan akun"
        description="Kelola kata sandi dan lihat detail sesi pengelola situs."
      />

      <div className="grid gap-5 md:grid-cols-12">
        <div className="md:col-span-7">
          <AccountForm />
        </div>

        <aside className="space-y-4 md:col-span-5">
          <div className="admin-card p-5">
            <p className="label mb-3">Detail akun</p>
            <dl className="space-y-3 font-body text-sm">
              <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-2">
                <dt className="text-cocoa">Email</dt>
                <dd className="max-w-[15rem] truncate text-right">
                  {user.email ?? "—"}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-2">
                <dt className="text-cocoa">Terakhir masuk</dt>
                <dd className="text-right">
                  {user.last_sign_in_at
                    ? formatDateID(user.last_sign_in_at)
                    : "—"}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-cocoa">Peran</dt>
                <dd className="text-right">Admin tunggal</dd>
              </div>
            </dl>
          </div>

          <div className="admin-card p-5">
            <p className="label mb-3">Pemulihan</p>
            <p className="font-body text-sm leading-relaxed text-cocoa">
              Jika kata sandi hilang, buka dashboard Supabase → Authentication →
              Users, lalu reset pengguna admin. Simpan kata sandi di pengelola
              kata sandi, bukan di catatan biasa.
            </p>
          </div>

          <form action={signOut}>
            <button
              type="submit"
              className="btn-outline w-full justify-between px-3 py-3 text-[9px]"
            >
              Keluar dari sesi ini
              <LogOutIcon className="size-4" />
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
