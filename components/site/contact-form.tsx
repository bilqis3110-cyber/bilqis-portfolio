"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/ui/icons";
import { sendMessage } from "@/lib/actions/messages";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span
      id={id}
      className="mt-1.5 block font-mono text-[11px] uppercase tracking-[0.06em] text-[#d6331f]"
    >
      {message}
    </span>
  );
}

export function ContactForm({ serverStartedAt }: { serverStartedAt: number }) {
  const [state, formAction, pending] = useActionState(
    sendMessage,
    initialState,
  );
  const [startedAt, setStartedAt] = useState(serverStartedAt);
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const formRef = useRef<HTMLFormElement>(null);
  const alertRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  useEffect(() => {
    if (state.status !== "error") return;
    if (state.values) setValues(state.values);

    const invalid = formRef.current?.querySelector<HTMLElement>(
      '[aria-invalid="true"]',
    );
    const target = invalid ?? alertRef.current;
    if (!target) return;

    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state]);

  const update = (field: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  if (state.status === "success") {
    return (
      <div className="rounded-[1.6rem] bg-acid p-8 md:p-10">
        <span className="grid size-14 place-items-center rounded-full bg-night text-acid">
          <CheckIcon className="size-6" />
        </span>
        <p className="eyebrow mb-3 mt-6 text-night/60">Terkirim</p>
        <p className="max-w-md text-3xl font-bold leading-tight tracking-tight md:text-4xl">
          {state.message}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn btn-night mt-8"
        >
          Kirim pesan lain
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} className="space-y-8" noValidate>
      {state.status === "error" && state.message ? (
        <p
          ref={alertRef}
          role="alert"
          tabIndex={-1}
          className="rounded-2xl border border-[#d6331f]/40 bg-[#d6331f]/5 px-4 py-3 text-sm text-[#b0281a] outline-none"
        >
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="eyebrow text-night/55">
            Nama
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="Nama lengkap"
            className="field mt-2"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(state.errors?.name)}
            aria-describedby={state.errors?.name ? "contact-name-error" : undefined}
          />
          <FieldError id="contact-name-error" message={state.errors?.name} />
        </div>

        <div>
          <label htmlFor="contact-email" className="eyebrow text-night/55">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="nama@email.com"
            className="field mt-2"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(state.errors?.email)}
            aria-describedby={
              state.errors?.email ? "contact-email-error" : undefined
            }
          />
          <FieldError id="contact-email-error" message={state.errors?.email} />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="eyebrow text-night/55">
          Subjek <span className="normal-case tracking-normal">(opsional)</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={120}
          placeholder="Undangan MC, kolaborasi, atau sapaan"
          className="field mt-2"
          value={values.subject}
          onChange={(event) => update("subject", event.target.value)}
          aria-invalid={Boolean(state.errors?.subject)}
          aria-describedby={
            state.errors?.subject ? "contact-subject-error" : undefined
          }
        />
        <FieldError id="contact-subject-error" message={state.errors?.subject} />
      </div>

      <div>
        <label htmlFor="contact-message" className="eyebrow text-night/55">
          Pesan
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          placeholder="Ceritakan acara, ide, atau pertanyaanmu."
          className="field mt-2 resize-y"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(state.errors?.message)}
          aria-describedby={
            state.errors?.message ? "contact-message-error" : undefined
          }
        />
        <FieldError id="contact-message-error" message={state.errors?.message} />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <div className="flex flex-col gap-4 border-t border-night/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-sm leading-snug text-night/55">
          Data hanya dipakai untuk membalas pesan. Tidak ada daftar email.
        </p>
        <button type="submit" disabled={pending} className="btn btn-night disabled:opacity-50" data-cursor="Kirim" data-launch>
          {pending ? "Mengirim…" : "Kirim pesan"}
          <CheckIcon className="size-4" />
        </button>
      </div>
    </form>
  );
}
