import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { AdminPageHeader } from "@/components/admin/page-header";
import { GalleryManager } from "@/components/admin/gallery-manager";
import { getAdminGallery } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Galeri" };

export default async function AdminGalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [items, params] = await Promise.all([getAdminGallery(), searchParams]);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        index="03"
        label="Galeri"
        title="Arsip visual"
        description={`${items.length} plate terbit. Ganti ilustrasi dengan foto asli kapan saja.`}
        action={
          <Link href="/galeri" className="btn-outline">
            Lihat galeri
            <ArrowUpRight className="size-4" />
          </Link>
        }
      />

      {params.saved ? (
        <p
          role="status"
          className="border border-olive/40 bg-olive/5 px-4 py-3 font-body text-sm text-olive"
        >
          Plate baru tersimpan dan galeri sudah diperbarui.
        </p>
      ) : null}

      <GalleryManager items={items} />
    </div>
  );
}
