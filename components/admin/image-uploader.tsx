"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { TrashIcon, UploadIcon } from "@/components/ui/icons";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];

type Folder = "portrait" | "works" | "gallery";

export function ImageUploader({
  name,
  defaultValue,
  folder,
  label = "Gambar",
  helper = "JPG, PNG, WEBP, atau AVIF. Maksimal 5 MB.",
  aspect = "square",
  onChange,
}: {
  name?: string;
  defaultValue?: string | null;
  folder: Folder;
  label?: string;
  helper?: string;
  aspect?: "square" | "portrait" | "wide";
  onChange?: (value: string) => void;
}) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function applyValue(next: string) {
    setValue(next);
    onChange?.(next);
  }

  const aspectClass =
    aspect === "portrait"
      ? "aspect-[4/5]"
      : aspect === "wide"
        ? "aspect-[16/9]"
        : "aspect-square";

  async function upload(file: File) {
    setError("");

    if (!ALLOWED.includes(file.type)) {
      setError("Format gambar tidak didukung. Gunakan JPG, PNG, WEBP, atau AVIF.");
      return;
    }

    if (file.size > MAX_SIZE) {
      setError("Ukuran gambar melebihi 5 MB.");
      return;
    }

    setUploading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError("Sesi login berakhir. Masuk ulang lalu coba lagi.");
        return;
      }

      const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = `${folder}/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage
        .from("portfolio")
        .upload(path, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) {
        console.error("upload failed", uploadError);
        setError("Gambar gagal diunggah. Coba lagi.");
        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("portfolio").getPublicUrl(path);

      setValue(publicUrl);
      onChange?.(publicUrl);
    } catch (uploadError) {
      console.error(uploadError);
      setError("Gambar gagal diunggah. Coba lagi.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <p className="label mb-1.5">{label}</p>
      {name ? <input type="hidden" name={name} value={value} /> : null}

      <div className="relative overflow-hidden border border-ink/20 bg-paper-deep">
        <div className={`relative ${aspectClass} w-full`}>
          {value ? (
            <Image
              src={value}
              alt="Pratinjau gambar"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center px-4 text-center">
              <div>
                <UploadIcon className="mx-auto size-6 text-ink/40" />
                <p className="mt-2 font-body text-sm italic text-cocoa">
                  Belum ada gambar
                </p>
              </div>
            </div>
          )}

          {uploading ? (
            <div className="absolute inset-0 grid place-items-center bg-ink/60 text-paper-light">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
                Mengunggah…
              </p>
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="btn-outline px-3 py-2 text-[9px] disabled:opacity-50"
        >
          {value ? "Ganti gambar" : "Pilih gambar"}
          <UploadIcon className="size-3.5" />
        </button>
        {value ? (
          <button
            type="button"
            onClick={() => applyValue("")}
            className="inline-flex items-center gap-2 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-oxblood hover:bg-oxblood/5"
          >
            Hapus
            <TrashIcon className="size-3.5" />
          </button>
        ) : null}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED.join(",")}
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void upload(file);
          event.target.value = "";
        }}
      />

      {error ? (
        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
          {error}
        </p>
      ) : (
        <p className="mt-1.5 font-body text-xs leading-snug text-cocoa">{helper}</p>
      )}
    </div>
  );
}
