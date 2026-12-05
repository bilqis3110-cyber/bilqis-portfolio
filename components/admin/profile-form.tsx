"use client";

import { useActionState, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  PlusIcon,
  TrashIcon,
} from "@/components/ui/icons";
import { ImageUploader } from "@/components/admin/image-uploader";
import {
  TextAreaField,
  TextField,
} from "@/components/admin/form-fields";
import { updateProfile } from "@/lib/actions/profile";
import type { ActionState, Principle, SiteContent, Skill } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

function Section({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="admin-card p-5 md:p-6">
      <div className="mb-5 border-b border-ink/15 pb-3">
        <h2 className="font-display text-2xl leading-none tracking-tight">
          {title}
        </h2>
        {note ? (
          <p className="mt-1.5 font-body text-sm leading-snug text-cocoa">{note}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export function ProfileForm({ site }: { site: SiteContent }) {
  const [state, formAction, pending] = useActionState(
    updateProfile,
    initialState,
  );
  const [skills, setSkills] = useState<Skill[]>(
    Array.isArray(site.skills) ? site.skills : [],
  );
  const [principles, setPrinciples] = useState<Principle[]>(
    Array.isArray(site.principles) ? site.principles : [],
  );

  function move<T>(list: T[], index: number, direction: -1 | 1): T[] {
    const target = index + direction;
    if (target < 0 || target >= list.length) return list;
    const copy = [...list];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    return copy;
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.status === "error" ? (
        <p
          role="alert"
          className="border border-oxblood/40 bg-oxblood/5 px-4 py-3 font-body text-sm text-oxblood"
        >
          {state.message}
        </p>
      ) : null}
      {state.status === "success" ? (
        <p
          role="status"
          className="border border-olive/40 bg-olive/5 px-4 py-3 font-body text-sm text-olive"
        >
          {state.message}
        </p>
      ) : null}

      <Section
        title="Identitas"
        note="Nama, tagline, dan kalimat pembuka yang tampil di halaman utama."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <TextField
            label="Nama tampilan"
            name="display_name"
            defaultValue={site.display_name}
            required
            maxLength={80}
            error={state.errors?.display_name}
          />
          <TextField
            label="Tagline"
            name="tagline"
            defaultValue={site.tagline}
            required
            maxLength={120}
            error={state.errors?.tagline}
          />
          <TextField
            label="Kicker edisi"
            name="hero_kicker"
            defaultValue={site.hero_kicker}
            required
            maxLength={120}
            error={state.errors?.hero_kicker}
          />
          <TextAreaField
            label="Kutipan hero"
            name="hero_quote"
            defaultValue={site.hero_quote}
            rows={3}
            maxLength={400}
            error={state.errors?.hero_quote}
          />
        </div>
      </Section>

      <Section
        title="Narasi"
        note="Teks manifesto di beranda dan cerita panjang di halaman Tentang."
      >
        <div className="grid gap-4">
          <TextAreaField
            label="Manifesto — pembuka"
            name="manifesto_lead"
            defaultValue={site.manifesto_lead}
            rows={3}
            maxLength={500}
            error={state.errors?.manifesto_lead}
          />
          <TextAreaField
            label="Manifesto — isi"
            name="manifesto_body"
            defaultValue={site.manifesto_body}
            rows={6}
            maxLength={4000}
            hint="Pisahkan paragraf dengan satu baris kosong."
            error={state.errors?.manifesto_body}
          />
          <TextField
            label="Kutipan tarik"
            name="pull_quote"
            defaultValue={site.pull_quote}
            required
            maxLength={240}
            error={state.errors?.pull_quote}
          />
          <TextAreaField
            label="Tentang — pembuka"
            name="about_lead"
            defaultValue={site.about_lead}
            rows={2}
            maxLength={300}
            error={state.errors?.about_lead}
          />
          <TextAreaField
            label="Tentang — isi"
            name="about_body"
            defaultValue={site.about_body}
            rows={8}
            maxLength={5000}
            hint="Pisahkan paragraf dengan satu baris kosong."
            error={state.errors?.about_body}
          />
        </div>
      </Section>

      <Section
        title="Prinsip"
        note="Tiga hal yang kamu pegang. Tampil di halaman Tentang."
      >
        <div className="space-y-3">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="grid gap-3 border border-ink/15 bg-paper p-3 md:grid-cols-[1fr_1.6fr_auto]"
            >
              <div>
                <label className="label mb-1.5 block" htmlFor={`principle-title-${index}`}>
                  Judul {index + 1}
                </label>
                <input
                  id={`principle-title-${index}`}
                  value={principle.title}
                  maxLength={60}
                  onChange={(event) =>
                    setPrinciples((list) =>
                      list.map((item, itemIndex) =>
                        itemIndex === index
                          ? { ...item, title: event.target.value }
                          : item,
                      ),
                    )
                  }
                  className="field-boxed"
                />
              </div>
              <div>
                <label className="label mb-1.5 block" htmlFor={`principle-body-${index}`}>
                  Penjelasan
                </label>
                <input
                  id={`principle-body-${index}`}
                  value={principle.body}
                  maxLength={300}
                  onChange={(event) =>
                    setPrinciples((list) =>
                      list.map((item, itemIndex) =>
                        itemIndex === index
                          ? { ...item, body: event.target.value }
                          : item,
                      ),
                    )
                  }
                  className="field-boxed"
                />
              </div>
              <div className="flex items-end gap-1 pb-1">
                <button
                  type="button"
                  onClick={() => setPrinciples((list) => move(list, index, -1))}
                  className="grid size-9 place-items-center border border-ink/20"
                  aria-label="Naikkan prinsip"
                  disabled={index === 0}
                >
                  <ChevronLeft className="size-4 -rotate-90" />
                </button>
                <button
                  type="button"
                  onClick={() => setPrinciples((list) => move(list, index, 1))}
                  className="grid size-9 place-items-center border border-ink/20"
                  aria-label="Turunkan prinsip"
                  disabled={index === principles.length - 1}
                >
                  <ChevronRight className="size-4 rotate-90" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPrinciples((list) =>
                      list.filter((_, itemIndex) => itemIndex !== index),
                    )
                  }
                  className="grid size-9 place-items-center border border-oxblood/30 text-oxblood"
                  aria-label="Hapus prinsip"
                >
                  <TrashIcon className="size-4" />
                </button>
              </div>
            </div>
          ))}

          {principles.length < 6 ? (
            <button
              type="button"
              onClick={() =>
                setPrinciples((list) => [...list, { title: "", body: "" }])
              }
              className="btn-outline px-3 py-2 text-[9px]"
            >
              Tambah prinsip
              <PlusIcon className="size-3.5" />
            </button>
          ) : null}
        </div>

        <input
          type="hidden"
          name="principles"
          value={JSON.stringify(principles)}
        />
      </Section>

      <Section
        title="Kontak & sosial"
        note="Kanal kosong tidak akan ditampilkan di situs."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <TextField
            label="Email"
            name="email"
            type="email"
            defaultValue={site.email ?? ""}
            placeholder="nama@email.com"
            error={state.errors?.email}
          />
          <TextField
            label="Instagram"
            name="instagram"
            defaultValue={site.instagram ?? ""}
            placeholder="https://instagram.com/…"
            hint="Boleh URL lengkap atau nama pengguna."
            error={state.errors?.instagram}
          />
          <TextField
            label="WhatsApp"
            name="whatsapp"
            defaultValue={site.whatsapp ?? ""}
            placeholder="08xxxxxxxxxx"
            hint="Nomor atau tautan wa.me."
            error={state.errors?.whatsapp}
          />
          <TextField
            label="Lokasi"
            name="location"
            defaultValue={site.location}
            required
            error={state.errors?.location}
          />
          <TextField
            label="Sekolah"
            name="school"
            defaultValue={site.school}
            required
            error={state.errors?.school}
          />
          <TextField
            label="Periode"
            name="period"
            defaultValue={site.period}
            required
            error={state.errors?.period}
          />
          <TextAreaField
            label="Catatan ketersediaan"
            name="availability"
            defaultValue={site.availability}
            rows={2}
            maxLength={200}
            error={state.errors?.availability}
            className="md:col-span-2"
          />
        </div>
      </Section>

      <Section
        title="Potret"
        note="Gambar ini muncul di hero beranda dan halaman Tentang."
      >
        <div className="grid gap-5 md:grid-cols-[220px_1fr] md:items-start">
          <ImageUploader
            name="portrait_url"
            defaultValue={site.portrait_url}
            folder="portrait"
            label="Foto potret"
            aspect="portrait"
          />
          <div className="border border-ink/15 bg-paper p-4">
            <p className="label mb-2">Catatan</p>
            <p className="font-body text-sm leading-relaxed text-cocoa">
              Gunakan foto vertikal dengan wajah jelas. Rasio yang paling aman
              adalah 4:5. Selama belum ada foto, situs memakai plate monogram
              sebagai gantinya.
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Keahlian"
        note="Daftar kemampuan yang tampil di beranda dan halaman Tentang."
      >
        <div className="space-y-3">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="grid gap-3 border border-ink/15 bg-paper p-3 md:grid-cols-[1fr_1.6fr_auto]"
            >
              <div>
                <label className="label mb-1.5 block" htmlFor={`skill-label-${index}`}>
                  Keahlian {index + 1}
                </label>
                <input
                  id={`skill-label-${index}`}
                  value={skill.label}
                  maxLength={80}
                  onChange={(event) =>
                    setSkills((list) =>
                      list.map((item, itemIndex) =>
                        itemIndex === index
                          ? { ...item, label: event.target.value }
                          : item,
                      ),
                    )
                  }
                  className="field-boxed"
                />
              </div>
              <div>
                <label className="label mb-1.5 block" htmlFor={`skill-note-${index}`}>
                  Catatan
                </label>
                <input
                  id={`skill-note-${index}`}
                  value={skill.note ?? ""}
                  maxLength={300}
                  onChange={(event) =>
                    setSkills((list) =>
                      list.map((item, itemIndex) =>
                        itemIndex === index
                          ? { ...item, note: event.target.value }
                          : item,
                      ),
                    )
                  }
                  className="field-boxed"
                />
              </div>
              <div className="flex items-end gap-1 pb-1">
                <button
                  type="button"
                  onClick={() => setSkills((list) => move(list, index, -1))}
                  className="grid size-9 place-items-center border border-ink/20"
                  aria-label="Naikkan keahlian"
                  disabled={index === 0}
                >
                  <ChevronLeft className="size-4 -rotate-90" />
                </button>
                <button
                  type="button"
                  onClick={() => setSkills((list) => move(list, index, 1))}
                  className="grid size-9 place-items-center border border-ink/20"
                  aria-label="Turunkan keahlian"
                  disabled={index === skills.length - 1}
                >
                  <ChevronRight className="size-4 rotate-90" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSkills((list) =>
                      list.filter((_, itemIndex) => itemIndex !== index),
                    )
                  }
                  className="grid size-9 place-items-center border border-oxblood/30 text-oxblood"
                  aria-label="Hapus keahlian"
                >
                  <TrashIcon className="size-4" />
                </button>
              </div>
            </div>
          ))}

          {skills.length < 12 ? (
            <button
              type="button"
              onClick={() =>
                setSkills((list) => [...list, { label: "", note: "" }])
              }
              className="btn-outline px-3 py-2 text-[9px]"
            >
              Tambah keahlian
              <PlusIcon className="size-3.5" />
            </button>
          ) : null}
        </div>

        <input type="hidden" name="skills" value={JSON.stringify(skills)} />
      </Section>

      <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 border border-ink/25 bg-paper/95 px-4 py-3 backdrop-blur">
        <p className="font-body text-sm text-cocoa">
          {state.status === "success"
            ? state.message
            : "Perubahan belum disimpan sampai tombol ditekan."}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="btn-stamp disabled:opacity-50"
        >
          {pending ? "Menyimpan…" : "Simpan profil"}
        </button>
      </div>
    </form>
  );
}
