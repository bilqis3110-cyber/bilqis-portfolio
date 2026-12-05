import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/page-header";
import { WorkForm } from "@/components/admin/work-form";
import { createWork } from "@/lib/actions/works";

export const metadata: Metadata = { title: "Karya baru" };

export default function AdminNewWorkPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        index="02"
        label="Karya"
        title="Karya baru"
        description="Isi dokumentasi dengan jujur: peran, proses, dan pelajaran yang diambil."
        action={
          <Link href="/admin/karya" className="btn-outline">
            Kembali
          </Link>
        }
      />
      <WorkForm action={createWork} mode="create" />
    </div>
  );
}
