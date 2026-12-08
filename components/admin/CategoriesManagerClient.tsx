'use client';

import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import { Eye, Pencil, X } from 'lucide-react';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import { resolveMediaUrl } from '@/lib/media';
import type { MenuCategorySlug } from '@/types';

export interface AdminCategoryItem {
  id: string;
  slug: 'breakfast' | 'veg-meals' | 'non-veg-meals' | 'fish-fry';
  menuFilter: MenuCategorySlug;
  href: string;
  title: { en: string; ta: string };
  description: { en: string; ta: string };
  image: string;
  imageAlt: { en: string; ta: string };
  foodType: 'veg' | 'non-veg' | 'both';
  sortOrder: number;
  isPublished: boolean;
}

export function CategoriesManagerClient({
  initialCategories,
}: {
  initialCategories: AdminCategoryItem[];
}) {
  const [categories, setCategories] =
    useState<AdminCategoryItem[]>(initialCategories);
  const [editing, setEditing] = useState<AdminCategoryItem | null>(null);
  const [previewLocale, setPreviewLocale] = useState<'en' | 'ta' | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch(
        `/api/admin/categories/${encodeURIComponent(editing.id)}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editing),
        }
      );

      const data = (await res.json()) as {
        category?: AdminCategoryItem;
        error?: string;
      };
      if (!res.ok || !data.category) {
        throw new Error(data.error || 'Failed to update category.');
      }

      setCategories((prev) =>
        prev.map((c) => (c.id === editing.id ? data.category! : c))
      );
      setEditing(null);
      setFeedback('Category saved & public pages revalidated.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="rounded-xl border border-leaf/30 bg-leaf/10 px-4 py-3 text-sm font-medium text-leaf-dark">
          {feedback}
        </div>
      )}

      {editing && (
        <div className="rounded-3xl border border-maroon/20 bg-white p-6 shadow-card sm:p-8">
          <div className="mb-5 flex items-center justify-between border-b border-maroon/10 pb-3">
            <h2 className="font-heading text-xl font-bold text-ink">
              Edit Category: {editing.title.en}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-full p-2 text-ink-muted hover:bg-cream"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-ink">
                  Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={editing.title.en}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: { ...editing.title, en: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Title (Tamil) *
                </label>
                <input
                  type="text"
                  required
                  value={editing.title.ta}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: { ...editing.title, ta: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-ink">
                  Description (English) *
                </label>
                <textarea
                  rows={3}
                  required
                  value={editing.description.en}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      description: {
                        ...editing.description,
                        en: e.target.value,
                      },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Description (Tamil) *
                </label>
                <textarea
                  rows={3}
                  required
                  value={editing.description.ta}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      description: {
                        ...editing.description,
                        ta: e.target.value,
                      },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
                />
              </div>
            </div>

            <ImageUploadField
              label="Category Image"
              value={editing.image}
              onChange={(url) => setEditing({ ...editing, image: url })}
              folder="categories"
            />

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-ink">
                  Image Alt (English) *
                </label>
                <input
                  type="text"
                  required
                  value={editing.imageAlt.en}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      imageAlt: { ...editing.imageAlt, en: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Image Alt (Tamil) *
                </label>
                <input
                  type="text"
                  required
                  value={editing.imageAlt.ta}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      imageAlt: { ...editing.imageAlt, ta: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 font-tamil text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={editing.sortOrder}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      sortOrder: Number(e.target.value) || 0,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-sm font-medium text-leaf-dark">
              <input
                type="checkbox"
                checked={editing.isPublished}
                onChange={(e) =>
                  setEditing({ ...editing, isPublished: e.target.checked })
                }
              />
              <span>Published on Homepage</span>
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Category'}
              </button>
              <button
                type="button"
                onClick={() => setPreviewLocale(previewLocale ? null : 'en')}
                className="inline-flex items-center gap-1.5 rounded-full border border-maroon/25 bg-cream px-5 py-2.5 text-sm font-semibold text-maroon"
              >
                <Eye className="h-4 w-4" />
                <span>Preview Card</span>
              </button>
            </div>
          </form>

          {previewLocale && (
            <div className="mt-6 border-t border-maroon/10 pt-5">
              <div className="mb-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewLocale('en')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    previewLocale === 'en' ? 'bg-maroon text-white' : 'bg-cream'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewLocale('ta')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    previewLocale === 'ta' ? 'bg-maroon text-white' : 'bg-cream'
                  }`}
                >
                  தமிழ்
                </button>
              </div>
              <div className="max-w-xs overflow-hidden rounded-2xl border border-maroon/12 bg-white shadow-card">
                <div className="relative aspect-[4/3] w-full bg-cream-dark">
                  <Image
                    src={resolveMediaUrl(editing.image)}
                    alt={editing.imageAlt[previewLocale]}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-heading text-xl font-bold text-ink">
                    {editing.title[previewLocale]}
                  </h4>
                  <p className="mt-2 text-sm text-ink-muted">
                    {editing.description[previewLocale]}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-maroon/12 bg-white shadow-card"
          >
            <div className="relative aspect-[4/3] w-full bg-cream-dark">
              <Image
                src={resolveMediaUrl(cat.image)}
                alt={cat.imageAlt.en}
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-heading text-lg font-bold text-ink">
                {cat.title.en}
              </h3>
              <p className="font-tamil text-xs text-ink-muted">{cat.title.ta}</p>
              <p className="mt-2 flex-1 text-xs text-ink-muted">
                {cat.description.en}
              </p>
              <button
                type="button"
                onClick={() => setEditing(cat)}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl border border-maroon/25 bg-cream px-3 py-2 text-xs font-semibold text-maroon hover:bg-cream-dark"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit Category</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
