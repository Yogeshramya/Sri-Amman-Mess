'use client';

import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import { Award, Eye, Pencil, Plus, Trash2, X } from 'lucide-react';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import { FoodTypeBadge } from '@/components/common/FoodBadge';
import { resolveMediaUrl } from '@/lib/media';
import { formatInrPrice } from '@/lib/utils';
import { slugify } from '@/lib/validation';
import type { FoodType, MenuCategorySlug } from '@/types';

export interface AdminMenuItem {
  id: string;
  slug: string;
  name: { en: string; ta: string };
  description: { en: string; ta: string };
  category: MenuCategorySlug;
  foodType: FoodType;
  price: number | null;
  image: string;
  imageAlt: { en: string; ta: string };
  isAvailable: boolean;
  isFeatured: boolean;
  isSignature: boolean;
  isPublished: boolean;
  sortOrder: number;
}

const EMPTY_FORM: AdminMenuItem = {
  id: '',
  slug: '',
  name: { en: '', ta: '' },
  description: { en: '', ta: '' },
  category: 'breakfast',
  foodType: 'veg',
  price: null,
  image: '/images/breakfast/idly.jpg',
  imageAlt: { en: '', ta: '' },
  isAvailable: true,
  isFeatured: false,
  isSignature: false,
  isPublished: true,
  sortOrder: 10,
};

export function MenuManagerClient({
  initialItems,
}: {
  initialItems: AdminMenuItem[];
}) {
  const [items, setItems] = useState<AdminMenuItem[]>(initialItems);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<AdminMenuItem>(EMPTY_FORM);
  const [previewLocale, setPreviewLocale] = useState<'en' | 'ta' | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  function openNew() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, sortOrder: items.length + 1 });
    setFeedback(null);
    setFormOpen(true);
  }

  function openEdit(item: AdminMenuItem) {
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
      const payload = {
        ...form,
        slug: form.slug.trim() || slugify(form.name.en),
        id: editingId || form.id.trim() || slugify(form.name.en),
      };

      const url = editingId
        ? `/api/admin/menu/${encodeURIComponent(editingId)}`
        : '/api/admin/menu';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        item?: AdminMenuItem;
        error?: string;
      };
      if (!res.ok || !data.item) {
        throw new Error(data.error || 'Failed to save menu item.');
      }

      if (editingId) {
        setItems((prev) =>
          prev.map((it) => (it.id === editingId ? data.item! : it))
        );
      } else {
        setItems((prev) => [...prev, data.item!]);
      }

      setFormOpen(false);
      setFeedback('Menu item saved & public pages revalidated.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  async function quickToggleAvailability(item: AdminMenuItem) {
    const updated = { ...item, isAvailable: !item.isAvailable };
    const res = await fetch(`/api/admin/menu/${encodeURIComponent(item.id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    if (res.ok) {
      const data = (await res.json()) as { item: AdminMenuItem };
      setItems((prev) => prev.map((it) => (it.id === item.id ? data.item : it)));
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm('Delete this menu item permanently?')) return;
    const res = await fetch(`/api/admin/menu/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setItems((prev) => prev.filter((it) => it.id !== id));
      setFeedback('Menu item deleted & public pages revalidated.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-muted">
          Total items: <strong className="text-ink">{items.length}</strong>
        </p>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-maroon-dark"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Menu Item</span>
        </button>
      </div>

      {feedback && (
        <div className="rounded-xl border border-leaf/30 bg-leaf/10 px-4 py-3 text-sm font-medium text-leaf-dark">
          {feedback}
        </div>
      )}

      {/* Editor Modal / Panel */}
      {formOpen && (
        <div className="rounded-3xl border border-maroon/20 bg-white p-6 shadow-card sm:p-8">
          <div className="mb-5 flex items-center justify-between border-b border-maroon/10 pb-3">
            <h2 className="font-heading text-xl font-bold text-ink">
              {editingId ? `Edit: ${form.name.en}` : 'Add New Menu Item'}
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
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-ink">
                  Dish Name (English) *
                </label>
                <input
                  type="text"
                  required
                  value={form.name.en}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: { ...form.name, en: e.target.value },
                      slug: editingId ? form.slug : slugify(e.target.value),
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Dish Name (Tamil) *
                </label>
                <input
                  type="text"
                  required
                  value={form.name.ta}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: { ...form.name, ta: e.target.value },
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
                  value={form.description.en}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: { ...form.description, en: e.target.value },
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
                  value={form.description.ta}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: { ...form.description, ta: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <label className="block text-sm font-medium text-ink">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as MenuCategorySlug,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 bg-white px-3 py-2 text-sm"
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="veg-meals">Veg Meals</option>
                  <option value="non-veg-meals">Non-Veg Meals</option>
                  <option value="side-dishes">Side Dishes</option>
                  <option value="signature-specials">Signature Specials</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink">
                  Food Type
                </label>
                <select
                  value={form.foodType}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      foodType: e.target.value as FoodType,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 bg-white px-3 py-2 text-sm"
                >
                  <option value="veg">Vegetarian</option>
                  <option value="non-veg">Non-Vegetarian</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink">
                  Price (INR, blank = hidden)
                </label>
                <input
                  type="number"
                  min={0}
                  step="1"
                  value={form.price ?? ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      price:
                        e.target.value === '' ? null : Number(e.target.value),
                    })
                  }
                  placeholder="Optional"
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 text-sm"
                />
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
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <ImageUploadField
              label="Dish Image (Upload to Cloudflare R2 or enter path)"
              value={form.image}
              onChange={(url) => setForm({ ...form, image: url })}
              folder={
                form.category === 'breakfast'
                  ? 'breakfast'
                  : form.category === 'veg-meals'
                    ? 'veg-meals'
                    : form.category === 'non-veg-meals'
                      ? 'non-veg-meals'
                      : 'fish-fry'
              }
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-ink">
                  Image Alt Text (English) *
                </label>
                <input
                  type="text"
                  required
                  value={form.imageAlt.en}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      imageAlt: { ...form.imageAlt, en: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink">
                  Image Alt Text (Tamil) *
                </label>
                <input
                  type="text"
                  required
                  value={form.imageAlt.ta}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      imageAlt: { ...form.imageAlt, ta: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-5 rounded-2xl bg-cream/60 p-4 text-sm">
              <label className="inline-flex items-center gap-2 font-medium">
                <input
                  type="checkbox"
                  checked={form.isAvailable}
                  onChange={(e) =>
                    setForm({ ...form, isAvailable: e.target.checked })
                  }
                />
                <span>Available</span>
              </label>
              <label className="inline-flex items-center gap-2 font-medium">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm({ ...form, isFeatured: e.target.checked })
                  }
                />
                <span>Featured Dish</span>
              </label>
              <label className="inline-flex items-center gap-2 font-medium">
                <input
                  type="checkbox"
                  checked={form.isSignature}
                  onChange={(e) =>
                    setForm({ ...form, isSignature: e.target.checked })
                  }
                />
                <span>Signature Dish</span>
              </label>
              <label className="inline-flex items-center gap-2 font-medium text-leaf-dark">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) =>
                    setForm({ ...form, isPublished: e.target.checked })
                  }
                />
                <span>Published (uncheck to save as Draft)</span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark disabled:opacity-50"
              >
                {saving
                  ? 'Saving...'
                  : form.isPublished
                    ? 'Publish Changes'
                    : 'Save Draft'}
              </button>

              <button
                type="button"
                onClick={() => setPreviewLocale(previewLocale ? null : 'en')}
                className="inline-flex items-center gap-1.5 rounded-full border border-maroon/25 bg-cream px-5 py-2.5 text-sm font-semibold text-maroon hover:bg-cream-dark"
              >
                <Eye className="h-4 w-4" />
                <span>Preview Before Publishing</span>
              </button>

              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-full px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-ink"
              >
                Cancel
              </button>
            </div>
          </form>

          {/* Live Card Preview */}
          {previewLocale && (
            <div className="mt-6 border-t border-maroon/10 pt-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-heading text-base font-bold text-ink">
                  Live Card Preview
                </h3>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewLocale('en')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      previewLocale === 'en'
                        ? 'bg-maroon text-white'
                        : 'border border-maroon/20 bg-white text-ink'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewLocale('ta')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      previewLocale === 'ta'
                        ? 'bg-maroon text-white'
                        : 'border border-maroon/20 bg-white text-ink'
                    }`}
                  >
                    தமிழ்
                  </button>
                </div>
              </div>

              <div className="max-w-sm overflow-hidden rounded-2xl border border-maroon/12 bg-white shadow-card">
                <div className="relative aspect-[4/3] w-full bg-cream-dark">
                  {form.image && (
                    <Image
                      src={resolveMediaUrl(form.image)}
                      alt={form.imageAlt[previewLocale] || form.name.en}
                      fill
                      sizes="384px"
                      className="object-cover"
                    />
                  )}
                  {form.isSignature && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-maroon-dark/90 px-3 py-1 text-xs font-semibold text-gold-light">
                      <Award className="h-3.5 w-3.5" />
                      {previewLocale === 'ta' ? 'சிறப்பு உணவு' : 'Signature Dish'}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="mb-2 flex items-center justify-between">
                    <FoodTypeBadge
                      foodType={form.foodType}
                      label={
                        form.foodType === 'veg'
                          ? previewLocale === 'ta'
                            ? 'சைவம்'
                            : 'Veg'
                          : previewLocale === 'ta'
                            ? 'அசைவம்'
                            : 'Non-Veg'
                      }
                    />
                    {formatInrPrice(form.price) !== null && (
                      <span className="font-heading text-lg font-bold text-maroon">
                        {formatInrPrice(form.price)}
                      </span>
                    )}
                  </div>
                  <h4 className="font-heading text-xl font-bold text-ink">
                    {form.name[previewLocale] || 'Dish Name'}
                  </h4>
                  <p className="mt-2 text-sm text-ink-muted">
                    {form.description[previewLocale] || 'Dish description preview'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Items Table */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-maroon/12 bg-white shadow-sm"
          >
            <div className="relative aspect-[16/10] w-full bg-cream-dark">
              <Image
                src={resolveMediaUrl(item.image)}
                alt={item.imageAlt.en}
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
              <div className="flex items-center justify-between gap-2">
                <FoodTypeBadge
                  foodType={item.foodType}
                  label={item.foodType === 'veg' ? 'Veg' : 'Non-Veg'}
                />
                <span className="font-heading text-base font-bold text-maroon">
                  {formatInrPrice(item.price) ?? 'Price unset'}
                </span>
              </div>

              <h3 className="mt-2 font-heading text-lg font-bold text-ink">
                {item.name.en}
              </h3>
              <p className="font-tamil text-xs text-ink-muted">{item.name.ta}</p>
              <p className="mt-1 text-xs text-ink-muted">
                Category: {item.category}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-maroon/10 pt-3">
                <button
                  type="button"
                  onClick={() => quickToggleAvailability(item)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    item.isAvailable
                      ? 'bg-leaf/15 text-leaf-dark'
                      : 'bg-ink/10 text-ink-muted'
                  }`}
                >
                  {item.isAvailable ? 'Available' : 'Unavailable'}
                </button>

                <div className="flex items-center gap-1.5">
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
                    aria-label={`Delete ${item.name.en}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
