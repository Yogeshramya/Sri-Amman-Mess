'use client';

import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import { resolveMediaUrl } from '@/lib/media';
import type { GalleryCategory } from '@/types';

export interface AdminGalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  alt: { en: string; ta: string };
  caption: { en: string; ta: string };
  width: number;
  height: number;
  sortOrder: number;
  isPublished: boolean;
}

const EMPTY_GALLERY: AdminGalleryItem = {
  id: '',
  category: 'meals',
  image: '',
  alt: { en: '', ta: '' },
  caption: { en: '', ta: '' },
  width: 1200,
  height: 900,
  sortOrder: 10,
  isPublished: true,
};

export function GalleryManagerClient({
  initialItems,
}: {
  initialItems: AdminGalleryItem[];
}) {
  const [items, setItems] = useState<AdminGalleryItem[]>(initialItems);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<AdminGalleryItem>(EMPTY_GALLERY);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  function openNew() {
    setEditingId(null);
    setForm({ ...EMPTY_GALLERY, sortOrder: items.length + 1 });
    setFeedback(null);
    setFormOpen(true);
  }

  function openEdit(item: AdminGalleryItem) {
    setEditingId(item.id);
    setForm(item);
    setFeedback(null);
    setFormOpen(true);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const url = editingId
        ? `/api/admin/gallery/${encodeURIComponent(editingId)}`
        : '/api/admin/gallery';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as {
        item?: AdminGalleryItem;
        error?: string;
      };
      if (!res.ok || !data.item) {
        throw new Error(data.error || 'Failed to save gallery photo.');
      }

      if (editingId) {
        setItems((prev) =>
          prev.map((it) => (it.id === editingId ? data.item! : it))
        );
      } else {
        setItems((prev) => [data.item!, ...prev]);
      }

      setFormOpen(false);
      setFeedback('Gallery updated & public pages revalidated.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm('Remove this photo from the gallery?')) return;
    const res = await fetch(`/api/admin/gallery/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setItems((prev) => prev.filter((it) => it.id !== id));
      setFeedback('Photo removed from gallery & public pages revalidated.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-muted">
          Total photos: <strong className="text-ink">{items.length}</strong>
        </p>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark"
        >
          <Plus className="h-4 w-4" />
          <span>Upload Gallery Photo</span>
        </button>
      </div>

      {feedback && (
        <div className="rounded-xl border border-leaf/30 bg-leaf/10 px-4 py-3 text-sm font-medium text-leaf-dark">
          {feedback}
        </div>
      )}

      {formOpen && (
        <div className="rounded-3xl border border-maroon/20 bg-white p-6 shadow-card sm:p-8">
          <div className="mb-5 flex items-center justify-between border-b border-maroon/10 pb-3">
            <h2 className="font-heading text-xl font-bold text-ink">
              {editingId ? 'Edit Gallery Photo' : 'Upload New Gallery Photo'}
            </h2>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-full p-2 text-ink-muted hover:bg-cream"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <ImageUploadField
              label="Photo (Uploads directly to Cloudflare R2 when keys are configured)"
              value={form.image}
              onChange={(url) => setForm({ ...form, image: url })}
              folder="gallery"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-ink">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as Exclude<GalleryCategory, 'all'>,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 bg-white px-3.5 py-2 text-sm"
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="meals">Meals</option>
                  <option value="fish-fry">Fish Fry</option>
                  <option value="side-dishes">Side Dishes</option>
                  <option value="restaurant">Restaurant</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) =>
                    setForm({ ...form, sortOrder: Number(e.target.value) || 0 })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-ink">
                  Caption (English) *
                </label>
                <input
                  type="text"
                  required
                  value={form.caption.en}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      caption: { ...form.caption, en: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Caption (Tamil) *
                </label>
                <input
                  type="text"
                  required
                  value={form.caption.ta}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      caption: { ...form.caption, ta: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-ink">
                  Alt Text (English) *
                </label>
                <input
                  type="text"
                  required
                  value={form.alt.en}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      alt: { ...form.alt, en: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Alt Text (Tamil) *
                </label>
                <input
                  type="text"
                  required
                  value={form.alt.ta}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      alt: { ...form.alt, ta: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-sm font-medium text-leaf-dark">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) =>
                  setForm({ ...form, isPublished: e.target.checked })
                }
              />
              <span>Published in Public Gallery</span>
            </label>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Photo'}
              </button>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-full px-4 py-2.5 text-sm font-medium text-ink-muted"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-maroon/12 bg-white shadow-sm"
          >
            <div className="relative aspect-[4/3] w-full bg-cream-dark">
              <Image
                src={resolveMediaUrl(item.image)}
                alt={item.alt.en}
                fill
                sizes="380px"
                className="object-cover"
              />
              {!item.isPublished && (
                <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-ink">
                  Draft
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-maroon">
                {item.category}
              </span>
              <h3 className="mt-1 font-heading text-base font-bold text-ink">
                {item.caption.en}
              </h3>
              <p className="font-tamil text-xs text-ink-muted">{item.caption.ta}</p>
              <div className="mt-4 flex justify-end gap-2 border-t border-maroon/10 pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex items-center gap-1 rounded-lg border border-maroon/20 px-2.5 py-1.5 text-xs font-semibold text-maroon hover:bg-cream"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="inline-flex items-center rounded-lg border border-maroon/20 p-1.5 text-maroon hover:bg-maroon/10"
                  aria-label={`Delete ${item.caption.en}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
