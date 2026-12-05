"use client";

import { useActionState } from "react";
import { CheckIcon, PlusIcon } from "@/components/ui/icons";
import { ConfirmForm } from "@/components/admin/confirm-form";
import { ImageUploader } from "@/components/admin/image-uploader";
import { TextField } from "@/components/admin/form-fields";
import {
  createGalleryItem,
  deleteGalleryItem,
  updateGalleryItem,
} from "@/lib/actions/gallery";
import type { ActionState, GalleryItem } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

function GalleryRow({ item }: { item: GalleryItem }) {
  const [state, formAction, pending] = useActionState(
    updateGalleryItem.bind(null, item.id),
    initialState,
  );

  return (
    <div className="admin-card">
      <form action={formAction} className="p-4">
        <div className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
          <ImageUploader
            name="image_url"
            defaultValue={item.image_url}
            folder="gallery"
            label="Gambar"
            aspect="portrait"
            helper="Ganti foto plate ini."
          />

          <div className="space-y-3">
            <TextField
              label="Judul"
              name="title"
              defaultValue={item.title}
              required
              maxLength={120}
              error={state.errors?.title}
            />
            <TextField
              label="Keterangan"
              name="caption"
              defaultValue={item.caption ?? ""}
              maxLength={300}
              error={state.errors?.caption}
            />
            <div className="grid grid-cols-2 gap-3">
              <TextField
                label="Tahun"
                name="year"
                defaultValue={item.year ?? ""}
                maxLength={20}
                error={state.errors?.year}
              />
              <TextField
                label="Urutan"
                name="sort_order"
                type="number"
                defaultValue={item.sort_order}
                error={state.errors?.sort_order}
              />
            </div>

            {state.status === "error" ? (
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
                {state.message}
              </p>
            ) : null}
            {state.status === "success" ? (
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-olive">
                <CheckIcon className="size-3.5" />
                {state.message}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={pending}
                className="btn-stamp px-3 py-2 text-[9px] disabled:opacity-50"
              >
                {pending ? "Menyimpan…" : "Simpan plate"}
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="flex items-center justify-between gap-3 border-t border-ink/10 px-4 py-3">
        <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-cocoa">
          Plate {item.sort_order}
        </p>
        <ConfirmForm
          action={deleteGalleryItem.bind(null, item.id)}
          message={`Hapus plate "${item.title}"?`}
        >
          <button
            type="submit"
            className="border border-oxblood/30 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-oxblood transition-colors hover:bg-oxblood hover:text-paper-light"
          >
            Hapus plate
          </button>
        </ConfirmForm>
      </div>
    </div>
  );
}

export function GalleryManager({ items }: { items: GalleryItem[] }) {
  const [state, formAction, pending] = useActionState(
    createGalleryItem,
    initialState,
  );

  return (
    <div className="space-y-8">
      <section className="admin-card p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-ink/15 pb-3">
          <div>
            <h2 className="font-display text-2xl leading-none">Tambah plate</h2>
            <p className="mt-1.5 font-body text-sm text-cocoa">
              Unggah gambar, beri judul, lalu simpan.
            </p>
          </div>
          <PlusIcon className="size-5 text-cocoa" />
        </div>

        {state.status === "error" ? (
          <p
            role="alert"
            className="mb-4 border border-oxblood/40 bg-oxblood/5 px-4 py-3 font-body text-sm text-oxblood"
          >
            {state.message}
          </p>
        ) : null}

        <form action={formAction}>
          <div className="grid gap-4 md:grid-cols-[11rem_minmax(0,1fr)]">
            <ImageUploader
              name="image_url"
              folder="gallery"
              label="Gambar plate"
              aspect="portrait"
              helper="Wajib. Maksimal 5 MB."
            />
            <div className="space-y-3">
              <TextField
                label="Judul"
                name="title"
                required
                maxLength={120}
                placeholder="Panggung & Suara"
                error={state.errors?.title}
              />
              <TextField
                label="Keterangan"
                name="caption"
                maxLength={300}
                placeholder="Catatan singkat tentang plate ini."
                error={state.errors?.caption}
              />
              <div className="grid grid-cols-2 gap-3">
                <TextField
                  label="Tahun"
                  name="year"
                  maxLength={20}
                  placeholder="2025"
                  error={state.errors?.year}
                />
                <TextField
                  label="Urutan"
                  name="sort_order"
                  type="number"
                  defaultValue={items.length + 1}
                  error={state.errors?.sort_order}
                />
              </div>
              <button
                type="submit"
                disabled={pending}
                className="btn-stamp disabled:opacity-50"
              >
                {pending ? "Mengunggah…" : "Tambah plate"}
              </button>
            </div>
          </div>
        </form>
      </section>

      <div>
        <div className="mb-3 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl leading-none tracking-tight">
            Plate terbit
          </h2>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-cocoa">
            {items.length} plate
          </p>
        </div>

        {items.length > 0 ? (
          <div className="space-y-3">
            {items.map((item) => (
              <GalleryRow key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="admin-card p-8">
            <p className="font-display text-2xl leading-tight text-cocoa">
              Belum ada plate. Unggah gambar pertama di atas.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
