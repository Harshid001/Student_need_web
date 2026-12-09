"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ImagePlus, Loader2, Sparkles, Trash2 } from "lucide-react";
import { uploadImages } from "@/lib/api";
import { CURATED_PRODUCT_PHOTOS } from "@/lib/curated-photos";
import { cn } from "@/utils/cn";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

let idCounter = 0;
const nextId = () => {
  idCounter += 1;
  return `image-${idCounter}`;
};

/**
 * Photo picker that uploads files through /api/uploads (Cloudinary) and also
 * lets sellers select from curated local studio product photos.
 */
export function ImageUploader({
  value = [],
  onChange,
  onUploadingChange,
  max = 5,
  error,
  label = "Photos",
}) {
  const inputRef = useRef(null);
  const itemsRef = useRef([]);
  const [items, setItems] = useState(() =>
    (value ?? []).map((url) => ({ id: nextId(), url, status: "done" }))
  );
  const [uploadingCount, setUploadingCount] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const [showStudioPicker, setShowStudioPicker] = useState(false);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    onUploadingChange?.(uploadingCount > 0);
  }, [uploadingCount, onUploadingChange]);

  useEffect(
    () => () => {
      for (const item of itemsRef.current) {
        if (item.preview) URL.revokeObjectURL(item.preview);
      }
    },
    []
  );

  function sync(nextItems) {
    itemsRef.current = nextItems;
    setItems(nextItems);
    onChange(nextItems.filter((item) => item.status === "done").map((item) => item.url));
  }

  function toggleCuratedPhoto(url) {
    setUploadError("");
    const existing = itemsRef.current.find((item) => item.url === url);
    if (existing) {
      sync(itemsRef.current.filter((item) => item.id !== existing.id));
      return;
    }
    if (itemsRef.current.length >= max) {
      setUploadError(`You can add up to ${max} photos.`);
      return;
    }
    sync([...itemsRef.current, { id: nextId(), url, status: "done" }]);
  }

  function addFiles(fileList) {
    setUploadError("");
    const files = Array.from(fileList ?? []);
    const room = max - itemsRef.current.length;
    if (room <= 0) {
      setUploadError(`You can add up to ${max} photos.`);
      return;
    }

    const accepted = [];
    for (const file of files.slice(0, room)) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setUploadError("Photos must be JPG, PNG, or WebP.");
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        setUploadError("Each photo must be 5 MB or smaller.");
        continue;
      }
      accepted.push(file);
    }

    if (accepted.length === 0) return;

    const pending = accepted.map((file) => ({
      id: nextId(),
      file,
      preview: URL.createObjectURL(file),
      url: null,
      status: "uploading",
    }));

    sync([...itemsRef.current, ...pending]);
    setUploadingCount((count) => count + pending.length);

    for (const item of pending) {
      uploadItem(item.id, item.file);
    }
  }

  async function uploadItem(id, file) {
    try {
      const result = await uploadImages([file]);
      const url = result?.urls?.[0];
      if (!url) throw new Error("The upload finished without a URL. Please try again.");

      const target = itemsRef.current.find((item) => item.id === id);
      if (!target) return;

      if (target.preview) URL.revokeObjectURL(target.preview);
      sync(
        itemsRef.current.map((item) =>
          item.id === id ? { ...item, url, preview: undefined, status: "done" } : item
        )
      );
    } catch (uploadFailure) {
      const target = itemsRef.current.find((item) => item.id === id);
      if (target?.preview) URL.revokeObjectURL(target.preview);
      sync(itemsRef.current.filter((item) => item.id !== id));
      setUploadError(uploadFailure.message || "The photo could not be uploaded.");
    } finally {
      setUploadingCount((count) => Math.max(0, count - 1));
    }
  }

  function removeItem(id) {
    const target = itemsRef.current.find((item) => item.id === id);
    if (target?.preview) URL.revokeObjectURL(target.preview);
    sync(itemsRef.current.filter((item) => item.id !== id));
  }

  const shownError = error || uploadError;
  const selectedUrls = new Set(items.filter((item) => item.status === "done").map((item) => item.url));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-[var(--color-text-primary)]">
          {label} <span className="text-[var(--color-error)]">*</span>
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowStudioPicker((open) => !open)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-main)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-bg-warm-tint)] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {showStudioPicker ? "Hide studio gallery" : "Choose studio sample"}
          </button>
          <span className="text-xs font-medium tabular-nums text-[var(--color-text-muted)]">
            {items.filter((item) => item.status === "done").length}/{max}
          </span>
        </div>
      </div>

      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          addFiles(event.dataTransfer.files);
        }}
        className={cn(
          "mt-2.5 rounded-2xl border-2 border-dashed p-4 transition-colors duration-150",
          shownError
            ? "border-[var(--color-error)] bg-[var(--color-error-bg)]"
            : "border-[var(--color-border)] bg-[var(--color-bg-main)] hover:border-[var(--color-border-hover)]"
        )}
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((item) => {
            const preview = item.preview ?? item.url;
            const isUploading = item.status === "uploading";

            return (
              <div
                key={item.id}
                className="relative aspect-square overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
              >
                {preview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={preview} alt="" className="h-full w-full object-cover" />
                ) : null}

                {isUploading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-black/55 text-white">
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    <span className="text-[11px] font-medium">Uploading</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label="Remove photo"
                  className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1e1b18]/75 text-white transition-colors duration-150 hover:bg-[#1e1b18] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}

          {items.length < max && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-muted)] transition-colors duration-150 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
            >
              <ImagePlus className="h-6 w-6" aria-hidden="true" />
              <span className="text-xs font-medium">Upload photo</span>
            </button>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          onChange={(event) => {
            addFiles(event.target.files);
            event.target.value = "";
          }}
        />

        <p className="mt-3 text-xs text-[var(--color-text-muted)]">
          Drag and drop or upload JPG, PNG, or WebP (max 5 MB each, up to {max} photos), or pick a
          curated studio photo above.
        </p>
      </div>

      {showStudioPicker && (
        <div className="mt-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
          <p className="text-xs font-semibold text-[var(--color-text-primary)]">
            CampusCart studio product gallery
          </p>
          <p className="mt-0.5 text-[11px] text-[var(--color-text-secondary)]">
            Tap any photo to attach or remove it from your listing.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            {CURATED_PRODUCT_PHOTOS.map((photo) => {
              const active = selectedUrls.has(photo.url);
              return (
                <button
                  key={photo.url}
                  type="button"
                  onClick={() => toggleCuratedPhoto(photo.url)}
                  className={cn(
                    "group relative overflow-hidden rounded-xl border text-left transition-all duration-150 cursor-pointer",
                    active
                      ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/25"
                      : "border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
                  )}
                >
                  <div className="relative aspect-4/3 w-full bg-[var(--color-bg-secondary)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.url} alt={photo.label} className="h-full w-full object-cover" />
                    {active && (
                      <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <p className="truncate px-2 py-1.5 text-[10px] font-medium text-[var(--color-text-primary)]">
                    {photo.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {shownError && <p className="mt-1.5 text-xs text-[var(--color-error)]">{shownError}</p>}
    </div>
  );
}
