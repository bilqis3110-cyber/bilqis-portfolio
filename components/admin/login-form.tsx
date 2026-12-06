"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, EyeIcon, EyeOffIcon } from "@/components/ui/icons";
import { signIn } from "@/lib/actions/auth";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.status !== "error") return;
    if (!email) emailRef.current?.focus();
    else passwordRef.current?.focus();
  }, [state, email]);

  return (
    <form action={formAction} className="space-y-5">
      {state.status === "error" && state.message ? (
        <p
          role="alert"
          className="border border-oxblood/40 bg-oxblood/5 px-4 py-3 font-body text-sm text-oxblood"
        >
          {state.message}
        </p>
      ) : null}

      <div>
        <label htmlFor="admin-email" className="label">
          Email
        </label>
        <input
          id="admin-email"
          ref={emailRef}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="email admin"
          className="field-boxed mt-2"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="admin-password" className="label">
          Kata sandi
        </label>
        <div className="relative mt-2">
          <input
            id="admin-password"
            ref={passwordRef}
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className="field-boxed pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center text-ink/55 hover:text-ink"
            aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
          >
            {showPassword ? (
              <EyeOffIcon className="size-4" />
            ) : (
              <EyeIcon className="size-4" />
            )}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn-stamp w-full justify-between disabled:opacity-50"
      >
        {pending ? "Memeriksa…" : "Masuk ke ruang editor"}
        <ArrowRight className="size-4" />
      </button>

      <p className="font-body text-sm italic text-cocoa">
        Belum punya akses?{" "}
        <Link href="/" className="link-sweep ml-1 not-italic text-ink">
          kembali ke situs
        </Link>
        .
      </p>
    </form>
  );
}
