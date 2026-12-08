'use client';

import Image from 'next/image';
import { useState, type ChangeEvent } from 'react';
import { UploadCloud } from 'lucide-react';
import { resolveMediaUrl } from '@/lib/media';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: 'breakfast' | 'veg-meals' | 'non-veg-meals' | 'fish-fry' | 'restaurant' | 'gallery' | 'categories' | 'documents';
  accept?: string;
  isPdf?: boolean;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  folder,
  accept = 'image/jpeg,image/png,image/webp,image/avif',
  isPdf = false,
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const data = (await res.json()) as {
        url?: string;
        storage?: string;
        error?: string;
      };

      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Upload failed.');
      }

      onChange(data.url);
      setStatusMessage(
        data.storage === 'cloudflare-r2'
          ? 'Uploaded to Cloudflare R2'
          : 'Saved locally to public/'
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Upload failed.'
      );
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-ink">{label}</label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isPdf ? 'https://.../menu.pdf' : '/images/... or https://...'}
          className="flex-1 rounded-xl border border-maroon/20 bg-white px-3.5 py-2 text-sm text-ink focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/20"
        />

        <label className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-maroon/25 bg-cream px-4 py-2 text-xs font-semibold text-maroon transition-colors hover:bg-cream-dark">
          <UploadCloud className="h-4 w-4" aria-hidden="true" />
          <span>{uploading ? 'Uploading...' : 'Upload to R2'}</span>
          <input
            type="file"
            accept={accept}
            disabled={uploading}
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      </div>

      {statusMessage && (
        <p className="text-xs font-medium text-leaf-dark">{statusMessage}</p>
      )}
      {errorMessage && (
        <p className="text-xs font-medium text-maroon">{errorMessage}</p>
      )}

      {!isPdf && value && (
        <div className="relative mt-2 h-28 w-44 overflow-hidden rounded-xl border border-maroon/15 bg-cream-dark">
          <Image
            src={resolveMediaUrl(value)}
            alt="Selected media preview"
            fill
            sizes="176px"
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}
