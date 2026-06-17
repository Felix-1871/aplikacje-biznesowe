"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RoleProvider } from "./role-context";
import { RoleSwitcher } from "./role-switcher";

const links = [
  { href: "/", label: "Pulpit" },
  { href: "/servers", label: "Serwery" },
  { href: "/tasks", label: "Zadania" },
  { href: "/incidents", label: "Incydenty" },
  { href: "/admin", label: "Admin" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <RoleProvider>
      <div className="min-h-screen bg-slate-100 text-slate-950">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
                LinuxOps Manager
              </p>
              <h1 className="text-2xl font-bold">
                Zarządzanie serwerami Linux dla biznesu
              </h1>
            </div>
            <nav className="flex flex-wrap gap-2">
              {links.map((link) => (
                <Link
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    pathname === link.href
                      ? "bg-cyan-700 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[1fr_280px]">
          <section>{children}</section>
          <aside>
            <RoleSwitcher />
          </aside>
        </main>
      </div>
    </RoleProvider>
  );
}
