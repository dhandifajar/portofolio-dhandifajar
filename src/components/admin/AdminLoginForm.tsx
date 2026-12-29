"use client";

import { useActionState } from "react";
import { AlertCircle, Loader2, Lock } from "lucide-react";
import { signInAdminAction, type LoginActionState } from "@/lib/actions/auth";

const initialState: LoginActionState = { error: null };

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(
    signInAdminAction,
    initialState
  );

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      <label className="flex flex-col gap-1.5">
        <span className="font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--ink-secondary)]">
          ADMIN EMAIL
        </span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@domain.com"
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] transition-colors focus:border-[var(--accent-crimson)] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-crimson)]/25"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--ink-secondary)]">
          PASSWORD
        </span>
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] transition-colors focus:border-[var(--accent-crimson)] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-crimson)]/25"
        />
      </label>

      {state.error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{state.error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#161413] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[var(--accent-crimson)] disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>Sign In to Admin</span>
          </>
        )}
      </button>
    </form>
  );
}
