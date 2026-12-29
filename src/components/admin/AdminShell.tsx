"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, FolderKanban, Inbox, LogOut, Settings } from "lucide-react";
import { signOutAdminAction } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  unreadCount: number;
  userEmail: string;
  children: React.ReactNode;
}

export function AdminShell({ unreadCount, userEmail, children }: AdminShellProps) {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Projects",
      href: "/admin",
      icon: FolderKanban,
      active: pathname === "/admin" || pathname.startsWith("/admin/projects"),
    },
    {
      label: "Inbox",
      href: "/admin/inbox",
      icon: Inbox,
      active: pathname.startsWith("/admin/inbox"),
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    {
      label: "Settings",
      href: "/admin/settings",
      icon: Settings,
      active: pathname.startsWith("/admin/settings"),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-6">
            <Link
              href="/admin"
              className="flex items-center gap-2 whitespace-nowrap font-sans text-sm font-bold tracking-[-0.02em] text-[var(--ink-primary)]"
            >
              <span>
                dhandi{" "}
                <em className="font-serif text-[1.15em] font-normal italic text-[var(--accent-crimson)]">
                  fajar
                </em>
              </span>
              <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
                ADMIN
              </span>
            </Link>

            <nav aria-label="Admin navigation" className="hidden items-center gap-1 sm:flex">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      item.active
                        ? "bg-[#161413] text-[#FAF8F5]"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.badge !== undefined && (
                      <span
                        className={cn(
                          "inline-flex min-w-[18px] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-bold leading-none",
                          item.active
                            ? "bg-[#D9411E] text-white"
                            : "bg-[var(--accent-crimson)] text-white"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[11px] text-[var(--ink-muted)] lg:inline">
              {userEmail}
            </span>

            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-crimson)] hover:text-[var(--accent-crimson)]"
            >
              <span className="hidden sm:inline">Live Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <form action={signOutAdminAction}>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </form>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <nav
          aria-label="Admin mobile navigation"
          className="flex items-center gap-1.5 overflow-x-auto border-t border-[var(--border-hairline)] px-5 py-2 sm:hidden"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold",
                  item.active
                    ? "bg-[#161413] text-[#FAF8F5]"
                    : "bg-[var(--bg-subtle)] text-[var(--ink-secondary)]"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-[var(--accent-crimson)] px-1.5 py-0.5 font-mono text-[9.5px] font-bold leading-none text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-8 sm:px-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}
