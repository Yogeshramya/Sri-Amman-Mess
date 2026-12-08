'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Database } from 'lucide-react';

export function SeedButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSeed() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/seed', { method: 'POST' });
      const data = (await res.json()) as {
        result?: {
          menuSeeded: number;
          categoriesSeeded: number;
          gallerySeeded: number;
          businessSeeded: boolean;
        };
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || 'Seed failed.');
      }
      setMessage(
        `Seeded: ${data.result?.menuSeeded ?? 0} menu items, ${data.result?.categoriesSeeded ?? 0} categories, ${data.result?.gallerySeeded ?? 0} gallery photos.`
      );
      router.refresh();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Seed failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleSeed}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full bg-leaf px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-leaf-dark disabled:opacity-60"
      >
        <Database className="h-4 w-4" aria-hidden="true" />
        <span>
          {loading ? 'Seeding MongoDB...' : 'Seed Empty Collections from Defaults'}
        </span>
      </button>
      {message && <p className="text-xs font-medium text-ink-muted">{message}</p>}
    </div>
  );
}
