import Link from "next/link";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata = {
  title: "Sign In",
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-[420px] rounded-[24px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 shadow-[0_20px_50px_-28px_rgba(22,20,19,0.2)] sm:p-9">
        <div className="mb-6 flex flex-col gap-2">
          <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[var(--accent-crimson)]">
            [ RESTRICTED · CMS ]
          </span>
          <h1 className="font-sans text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
            dhandi{" "}
            <em className="font-serif text-[1.18em] font-normal italic text-[var(--accent-crimson)]">
              fajar
            </em>{" "}
            Admin
          </h1>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Manage published case studies, CV files, site settings, and HR messages.
          </p>
        </div>

        <AdminLoginForm />

        <div className="mt-6 border-t border-[var(--border-hairline)] pt-4 text-center">
          <Link
            href="/"
            className="font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-crimson)]"
          >
            &larr; Back to public portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
