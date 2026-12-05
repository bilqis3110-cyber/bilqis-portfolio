"use client";

import { useActionState } from "react";
import { CheckIcon } from "@/components/ui/icons";
import { updatePassword } from "@/lib/actions/account";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

export function AccountForm() {
  const [state, formAction, pending] = useActionState(
    updatePassword,
    initialState,
  );

  return (
    <form action={formAction} className="admin-card p-5 md:p-6">
      <h2 className="font-display text-2xl leading-none">Ganti kata sandi</h2>
      <p className="mt-1.5 max-w-md font-body text-sm leading-snug text-cocoa">
        Masukkan kata sandi saat ini sebagai konfirmasi, lalu kata sandi baru.
      </p>

      {state.status === "error" ? (
        <p
          role="alert"
          className="mt-4 border border-oxblood/40 bg-oxblood/5 px-4 py-3 font-body text-sm text-oxblood"
        >
          {state.message}
        </p>
      ) : null}
      {state.status === "success" ? (
        <p
          role="status"
          className="mt-4 flex items-center gap-2 border border-olive/40 bg-olive/5 px-4 py-3 font-body text-sm text-olive"
        >
          <CheckIcon className="size-4" />
          {state.message}
        </p>
      ) : null}

      <div className="mt-5 grid gap-4">
        <div>
          <label htmlFor="currentPassword" className="label mb-1.5 block">
            Kata sandi saat ini
          </label>
          <input
            id="currentPassword"
            name="currentPassword"
            type="password"
            required
            autoComplete="current-password"
            className="field-boxed"
          />
          {state.errors?.currentPassword ? (
            <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
              {state.errors.currentPassword}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="password" className="label mb-1.5 block">
              Kata sandi baru
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              className="field-boxed"
            />
            {state.errors?.password ? (
              <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
                {state.errors.password}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="confirm" className="label mb-1.5 block">
              Ulangi kata sandi baru
            </label>
            <input
              id="confirm"
              name="confirm"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              className="field-boxed"
            />
            {state.errors?.confirm ? (
              <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
                {state.errors.confirm}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn-stamp mt-5 disabled:opacity-50"
      >
        {pending ? "Menyimpan…" : "Perbarui kata sandi"}
      </button>
    </form>
  );
}
