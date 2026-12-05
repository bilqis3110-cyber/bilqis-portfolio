import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/page-header";
import { WorkForm } from "@/components/admin/work-form";
import { updateWork } from "@/lib/actions/works";
import { getAdminWorkById } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Sunting karya" };

export default async function AdminEditWorkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const work = await getAdminWorkById(id);

  if (!work) notFound();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        index="02"
        label="Karya"
        title="Sunting karya"
        description={work.title}
        action={
          <Link href="/admin/karya" className="btn-outline">
            Kembali
          </Link>
        }
      />
      <WorkForm
        action={updateWork.bind(null, work.id)}
        mode="edit"
        work={work}
      />
    </div>
  );
}
