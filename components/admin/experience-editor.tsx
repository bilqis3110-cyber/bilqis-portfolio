"use client";

import { useActionState, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  PlusIcon,
  TrashIcon,
} from "@/components/ui/icons";
import { updateExperiences } from "@/lib/actions/profile";
import type { ActionState, Experience } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

type Row = {
  id?: string;
  year: string;
  title: string;
  role: string;
  description: string;
  sort_order: number;
};

export function ExperienceEditor({
  experiences,
}: {
  experiences: Experience[];
}) {
  const [state, formAction, pending] = useActionState(
    updateExperiences,
    initialState,
  );
  const [rows, setRows] = useState<Row[]>(
    experiences.map((item) => ({
      id: item.id,
      year: item.year,
      title: item.title,
      role: item.role ?? "",
      description: item.description ?? "",
      sort_order: item.sort_order,
    })),
  );

  function update(index: number, patch: Partial<Row>) {
    setRows((list) =>
      list.map((row, rowIndex) =>
        rowIndex === index ? { ...row, ...patch } : row,
      ),
    );
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= rows.length) return;
    const copy = [...rows];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setRows(copy);
  }

  return (
    <form action={formAction} className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl leading-none tracking-tight">
            Kronik perjalanan
          </h2>
          <p className="mt-1.5 max-w-xl font-body text-sm leading-snug text-cocoa">
            Urutan baris mengikuti kolom “Urutan”. Tampil di beranda dan halaman
            Tentang.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setRows((list) => [
              ...list,
              {
                year: "",
                title: "",
                role: "",
                description: "",
                sort_order: list.length + 1,
              },
            ])
          }
          className="btn-outline px-3 py-2 text-[9px]"
        >
          Tambah baris
          <PlusIcon className="size-3.5" />
        </button>
      </div>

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

      <div className="space-y-3">
        {rows.map((row, index) => (
          <div
            key={row.id ?? `new-${index}`}
            className="grid gap-3 border border-ink/15 bg-paper-light p-3 md:grid-cols-12"
          >
            <div className="md:col-span-2">
              <label className="label mb-1.5 block">Tahun</label>
              <input
                value={row.year}
                onChange={(event) => update(index, { year: event.target.value })}
                maxLength={40}
                placeholder="2025/2026"
                className="field-boxed"
              />
            </div>
            <div className="md:col-span-4">
              <label className="label mb-1.5 block">Judul</label>
              <input
                value={row.title}
                onChange={(event) => update(index, { title: event.target.value })}
                maxLength={120}
                placeholder="Ketua Ekstrakurikuler Pramuka"
                className="field-boxed"
              />
            </div>
            <div className="md:col-span-4">
              <label className="label mb-1.5 block">Peran</label>
              <input
                value={row.role}
                onChange={(event) => update(index, { role: event.target.value })}
                maxLength={120}
                placeholder="Organisasi"
                className="field-boxed"
              />
            </div>
            <div className="md:col-span-1">
              <label className="label mb-1.5 block">Urutan</label>
              <input
                type="number"
                min={0}
                max={9999}
                value={row.sort_order}
                onChange={(event) =>
                  update(index, { sort_order: Number(event.target.value) })
                }
                className="field-boxed"
              />
            </div>
            <div className="md:col-span-1">
              <label className="label mb-1.5 block">&nbsp;</label>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  className="grid size-10 place-items-center border border-ink/20"
                  aria-label="Naikkan baris"
                  disabled={index === 0}
                >
                  <ChevronLeft className="size-4 -rotate-90" />
                </button>
                <button
                  type="button"
                  onClick={() => setRows((list) => list.filter((_, i) => i !== index))}
                  className="grid size-10 place-items-center border border-oxblood/30 text-oxblood"
                  aria-label="Hapus baris"
                >
                  <TrashIcon className="size-4" />
                </button>
              </div>
            </div>
            <div className="md:col-span-11">
              <label className="label mb-1.5 block">Keterangan</label>
              <textarea
                rows={2}
                value={row.description}
                onChange={(event) =>
                  update(index, { description: event.target.value })
                }
                maxLength={600}
                className="field-boxed resize-y"
              />
            </div>
            <div className="flex items-end justify-end md:col-span-1">
              <button
                type="button"
                onClick={() => move(index, 1)}
                className="grid size-10 place-items-center border border-ink/20"
                aria-label="Turunkan baris"
                disabled={index === rows.length - 1}
              >
                <ChevronRight className="size-4 rotate-90" />
              </button>
            </div>
          </div>
        ))}

        {rows.length === 0 ? (
          <p className="border border-ink/15 bg-paper-light px-4 py-6 font-body text-sm italic text-cocoa">
            Belum ada kronik. Tambahkan baris pertama.
          </p>
        ) : null}
      </div>

      <input type="hidden" name="experiences" value={JSON.stringify(rows)} />

      <div className="flex flex-wrap items-center justify-between gap-3 border border-ink/25 bg-paper/95 px-4 py-3">
        <p className="font-body text-sm text-cocoa">
          {state.status === "success"
            ? state.message
            : "Simpan setelah selesai mengedit kronik."}
        </p>
        <button type="submit" disabled={pending} className="btn-stamp disabled:opacity-50">
          {pending ? "Menyimpan…" : "Simpan kronik"}
        </button>
      </div>
    </form>
  );
}
