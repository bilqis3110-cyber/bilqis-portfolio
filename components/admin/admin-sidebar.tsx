"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DashboardIcon,
  ExternalIcon,
  ImageIcon,
  InboxIcon,
  KeyIcon,
  LogOutIcon,
  UserIcon,
  WorkIcon,
} from "@/components/ui/icons";
import { signOut } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Ringkasan", icon: DashboardIcon, exact: true },
  { href: "/admin/karya", label: "Karya", icon: WorkIcon },
  { href: "/admin/galeri", label: "Galeri", icon: ImageIcon },
  { href: "/admin/profil", label: "Profil", icon: UserIcon },
  { href: "/admin/pesan", label: "Pesan", icon: InboxIcon },
  { href: "/admin/akun", label: "Akun", icon: KeyIcon },
];

export function AdminSidebar({
  email,
  unread,
}: {
  email: string;
  unread: number;
}) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <aside className="bg-ink text-paper-light lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col">
      <div className="flex items-center justify-between gap-4 border-b border-paper-light/15 px-4 py-4 lg:border-b-0 lg:px-6 lg:py-6">
        <Link href="/admin" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center border border-paper-light/40 font-display text-xs italic">
            BKA
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-paper-light/50">
              The Bilqis Review
            </span>
            <span className="font-display text-base leading-none">
              Ruang Editor
            </span>
          </span>
        </Link>

        <form action={signOut} className="lg:hidden">
          <button
            type="submit"
            className="grid size-10 place-items-center border border-paper-light/25 text-paper-light/70"
            aria-label="Keluar"
          >
            <LogOutIcon className="size-4" />
          </button>
        </form>
      </div>

      <nav
        className="grid grid-cols-3 gap-1 border-b border-paper-light/15 px-3 py-3 lg:flex lg:flex-1 lg:flex-col lg:border-b-0 lg:px-3 lg:py-2"
        aria-label="Navigasi admin"
      >
        {links.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.href, link.exact);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1.5 px-2 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors lg:flex-row lg:items-center lg:justify-start lg:gap-3 lg:px-4 lg:text-[10px] lg:tracking-[0.14em]",
                active
                  ? "bg-paper-light/10 text-paper-light"
                  : "text-paper-light/55 hover:bg-paper-light/5 hover:text-paper-light",
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span>{link.label}</span>
              {link.href === "/admin/pesan" && unread > 0 ? (
                <span className="absolute right-1.5 top-1.5 grid min-w-4 place-items-center rounded-full bg-oxblood px-1 py-0.5 text-[8px] text-paper-light lg:static lg:ml-auto lg:min-w-5 lg:px-1.5">
                  {unread}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="hidden border-t border-paper-light/15 p-4 lg:block lg:p-6">
        <p className="mb-2 font-mono text-[8px] uppercase tracking-[0.16em] text-paper-light/40">
          Masuk sebagai
        </p>
        <p className="truncate font-body text-sm text-paper-light/80">{email}</p>

        <div className="mt-5 flex flex-col gap-2">
          <Link
            href="/"
            className="flex items-center justify-between gap-2 border border-paper-light/20 px-3 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-paper-light/70 transition-colors hover:bg-paper-light hover:text-ink"
          >
            Lihat situs
            <ExternalIcon className="size-3.5" />
          </Link>
          <form action={signOut}>
            <button
              type="submit"
              className="flex w-full items-center justify-between gap-2 px-3 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-paper-light/50 transition-colors hover:text-paper-light"
            >
              Keluar
              <LogOutIcon className="size-3.5" />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
