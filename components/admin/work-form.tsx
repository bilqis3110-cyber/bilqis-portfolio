"use client";

import { useActionState, useRef, useState } from "react";
import Link from "next/link";
import { PlusIcon, TrashIcon } from "@/components/ui/icons";
import { ImageUploader } from "@/components/admin/image-uploader";
import { CheckboxField, SelectField, TextAreaField, TextField } from "@/components/admin/form-fields";
import { slugify } from "@/lib/utils";
import type { ActionState, Work } from "@/lib/types";

type WorkFormProps = {
  action: (previous: ActionState, formData: FormData) => Promise<ActionState>;
  work?: Work;
  mode: "create" | "edit";
};

const initialState: ActionState = { status: "idle" };

const baseCategories = [
  "MC",
  "Pertunjukan",
  "Sastra",
  "Organisasi",
  "Kepanitiaan",
  "Akademik",
];

type GalleryRow = { id: string; url: string };

export function WorkForm({ action, work, mode }: WorkFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const [title, setTitle] = useState(work?.title ?? "");
  const [slug, setSlug] = useState(work?.slug ?? "");
  const slugTouched = useRef(Boolean(work));
  const [gallery, setGallery] = useState<GalleryRow[]>(() =>
    (work?.gallery_urls ?? []).map((url, index) => ({
      id: `existing-${index}`,
      url,
    })),
  );

  const categories = Array.from(
    new Set([work?.category, ...baseCategories].filter(Boolean) as string[]),
  );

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

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <section className="admin-card p-5 md:p-6">
            <div className="mb-4 border-b border-ink/15 pb-3">
              <h2 className="font-display text-2xl leading-none">Inti karya</h2>
            </div>

            <div className="grid gap-4">
              <div>
                <label htmlFor="work-title" className="label mb-1.5 block">
                  Judul <span className="text-oxblood">*</span>
                </label>
                <input
                  id="work-title"
                  name="title"
                  value={title}
                  required
                  maxLength={160}
                  onChange={(event) => {
                    setTitle(event.target.value);
                    if (!slugTouched.current) setSlug(slugify(event.target.value));
                  }}
                  className="field-boxed font-display text-xl"
                  placeholder="Master of Ceremony — Seminar Sekolah"
                />
                {state.errors?.title ? (
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
                    {state.errors.title}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="work-slug" className="label mb-1.5 block">
                  Slug URL <span className="text-oxblood">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="work-slug"
                    name="slug"
                    value={slug}
                    required
                    maxLength={160}
                    onChange={(event) => {
                      slugTouched.current = true;
                      setSlug(event.target.value);
                    }}
                    className="field-boxed font-mono text-xs"
                    placeholder="master-of-ceremony-seminar-sekolah"
                  />
                  <button
                    type="button"
                    onClick={() => setSlug(slugify(title))}
                    className="btn-outline shrink-0 px-3 py-2 text-[9px]"
                  >
                    Dari judul
                  </button>
                </div>
                <p className="mt-1.5 font-body text-xs text-cocoa">
                  Tautan: /karya/{slug || "slug-karya"}
                </p>
                {state.errors?.slug ? (
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
                    {state.errors.slug}
                  </p>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <SelectField
                  label="Kategori"
                  name="category"
                  options={categories}
                  defaultValue={work?.category ?? "MC"}
                  required
                  error={state.errors?.category}
                />
                <TextField
                  label="Tahun"
                  name="year"
                  defaultValue={work?.year ?? ""}
                  placeholder="2025"
                  maxLength={20}
                  error={state.errors?.year}
                />
                <TextField
                  label="Urutan"
                  name="sort_order"
                  type="number"
                  defaultValue={work?.sort_order ?? 1}
                  error={state.errors?.sort_order}
                />
              </div>

              <TextAreaField
                label="Ringkasan"
                name="excerpt"
                defaultValue={work?.excerpt ?? ""}
                rows={3}
                maxLength={300}
                hint="Satu atau dua kalimat. Tampil di kartu arsip."
                error={state.errors?.excerpt}
              />

              <TextAreaField
                label="Isi karya"
                name="description"
                defaultValue={work?.description ?? ""}
                rows={10}
                maxLength={10000}
                hint="Pisahkan paragraf dengan satu baris kosong."
                error={state.errors?.description}
              />
            </div>
          </section>

          <section className="admin-card p-5 md:p-6">
            <div className="mb-4 border-b border-ink/15 pb-3">
              <h2 className="font-display text-2xl leading-none">Plate tambahan</h2>
              <p className="mt-1.5 font-body text-sm text-cocoa">
                Foto pendukung yang tampil di halaman detail karya.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {gallery.map((row, index) => (
                <div key={row.id} className="border border-ink/15 bg-paper p-3">
                  <ImageUploader
                    label={`Plate ${index + 1}`}
                    folder="works"
                    defaultValue={row.url}
                    onChange={(value) =>
                      setGallery((list) =>
                        list.map((item) =>
                          item.id === row.id ? { ...item, url: value } : item,
                        ),
                      )
                    }
                    aspect="square"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setGallery((list) => list.filter((item) => item.id !== row.id))
                    }
                    className="mt-2 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-oxblood"
                  >
                    Hapus plate
                    <TrashIcon className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {gallery.length < 12 ? (
              <button
                type="button"
                onClick={() =>
                  setGallery((list) => [
                    ...list,
                    { id: crypto.randomUUID(), url: "" },
                  ])
                }
                className="btn-outline mt-4 px-3 py-2 text-[9px]"
              >
                Tambah plate
                <PlusIcon className="size-3.5" />
              </button>
            ) : null}

            <input
              type="hidden"
              name="gallery_urls"
              value={JSON.stringify(gallery.map((row) => row.url).filter(Boolean))}
            />
          </section>
        </div>

        <div className="space-y-5 lg:col-span-4">
          <section className="admin-card p-5">
            <p className="label mb-4">Publikasi</p>
            <div className="space-y-2">
              <CheckboxField
                label="Terbitkan"
                name="published"
                description="Tampil di arsip publik."
                defaultChecked={work?.published ?? true}
              />
              <CheckboxField
                label="Pilihan editor"
                name="featured"
                description="Tampil di beranda."
                defaultChecked={work?.featured ?? false}
              />
            </div>
          </section>

          <section className="admin-card p-5">
            <ImageUploader
              name="cover_url"
              defaultValue={work?.cover_url}
              folder="works"
              label="Gambar sampul"
              helper="Rasio 4:5 atau 16:9. Jika kosong, situs memakai sampul tipografis."
              aspect="portrait"
            />
          </section>

          <div className="admin-card space-y-2 p-5">
            <button
              type="submit"
              disabled={pending}
              className="btn-stamp w-full justify-center disabled:opacity-50"
            >
              {pending
                ? "Menyimpan…"
                : mode === "create"
                  ? "Terbitkan karya"
                  : "Simpan perubahan"}
            </button>
            <Link
              href="/admin/karya"
              className="btn-outline w-full justify-center px-3 py-2 text-[9px]"
            >
              Batal
            </Link>
            {work ? (
              <Link
                href={`/karya/${work.slug}`}
                className="block pt-2 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-cocoa hover:text-ink"
              >
                Lihat di situs ↗
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </form>
  );
}
