import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { getDashboardStats } from "@/lib/admin-data";
import { requireUser } from "@/lib/auth";

export default async function ProtectedAdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { user } = await requireUser();
  const stats = await getDashboardStats();

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <AdminSidebar email={user.email ?? ""} unread={stats.unread} />
      <main className="admin-main min-w-0 px-4 py-8 sm:px-6 md:px-10 md:py-12">
        <div className="mx-auto w-full max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
