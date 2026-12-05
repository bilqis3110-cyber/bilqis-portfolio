import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ExperienceEditor } from "@/components/admin/experience-editor";
import { ProfileForm } from "@/components/admin/profile-form";
import { getAdminExperiences, getAdminSiteContent } from "@/lib/admin-data";

export const metadata = { title: "Profil" };

export default async function AdminProfilePage() {
  const [site, experiences] = await Promise.all([
    getAdminSiteContent(),
    getAdminExperiences(),
  ]);

  if (!site) {
    return (
      <div>
        <AdminPageHeader
          index="04"
          label="Profil"
          title="Profil belum tersedia"
          description="Data site_content belum ada. Jalankan seed Supabase terlebih dahulu."
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        index="04"
        label="Profil"
        title="Wajah & cerita"
        description="Semua teks naratif situs, keahlian, kontak, dan potret. Perubahan langsung tampil setelah disimpan."
        action={
          <Link href="/tentang" className="btn-outline">
            Lihat halaman
            <ArrowUpRight className="size-4" />
          </Link>
        }
      />

      <ProfileForm site={site} />

      <div className="border-t border-ink/20 pt-8">
        <ExperienceEditor experiences={experiences} />
      </div>
    </div>
  );
}
