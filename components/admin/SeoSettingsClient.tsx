'use client';

import { useState, type FormEvent } from 'react';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import type { SeoRouteKey } from '@/lib/validation';

export interface AdminSeoSetting {
  route: SeoRouteKey;
  title: { en: string; ta: string };
  description: { en: string; ta: string };
  keywords: { en: string; ta: string };
  ogImage: string;
  isPublished: boolean;
}

const ROUTES: Array<{ key: SeoRouteKey; label: string; path: string }> = [
  { key: 'home', label: 'Homepage', path: '' },
  { key: 'breakfast', label: 'Breakfast Page', path: '/breakfast' },
  { key: 'veg-meals', label: 'Vegetarian Meals', path: '/veg-meals' },
  { key: 'non-veg-meals', label: 'Non-Veg Meals', path: '/non-veg-meals' },
  { key: 'fish-fry', label: 'Signature Fish Fry', path: '/fish-fry' },
  { key: 'menu', label: 'Full Menu', path: '/menu' },
  { key: 'about', label: 'About Us', path: '/about' },
  { key: 'gallery', label: 'Gallery', path: '/gallery' },
  { key: 'contact', label: 'Contact', path: '/contact' },
];

export function SeoSettingsClient({
  initialSettings,
  siteUrl,
}: {
  initialSettings: AdminSeoSetting[];
  siteUrl: string;
}) {
  const [settingsMap, setSettingsMap] = useState<
    Record<string, AdminSeoSetting>
  >(() => {
    const map: Record<string, AdminSeoSetting> = {};
    for (const s of initialSettings) {
      map[s.route] = s;
    }
    return map;
  });

  const [selectedRoute, setSelectedRoute] = useState<SeoRouteKey>('home');
  const [previewLocale, setPreviewLocale] = useState<'en' | 'ta'>('en');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const current: AdminSeoSetting = settingsMap[selectedRoute] ?? {
    route: selectedRoute,
    title: { en: '', ta: '' },
    description: { en: '', ta: '' },
    keywords: { en: '', ta: '' },
    ogImage: '',
    isPublished: true,
  };

  function updateCurrent(next: AdminSeoSetting) {
    setSettingsMap((prev) => ({
      ...prev,
      [selectedRoute]: next,
    }));
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/admin/seo-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(current),
      });

      const data = (await res.json()) as {
        setting?: AdminSeoSetting;
        error?: string;
      };
      if (!res.ok || !data.setting) {
        throw new Error(data.error || 'Failed to save SEO settings.');
      }

      updateCurrent(data.setting);
      setFeedback('SEO metadata updated & public pages revalidated.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  const routeMeta = ROUTES.find((r) => r.key === selectedRoute);
  const previewUrl = `${siteUrl.replace(/\/+$/, '')}/${previewLocale}${
    routeMeta?.path ?? ''
  }`;

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="rounded-xl border border-leaf/30 bg-leaf/10 px-4 py-3 text-sm font-medium text-leaf-dark">
          {feedback}
        </div>
      )}

      {/* Route Tabs */}
      <div className="flex flex-wrap gap-2">
        {ROUTES.map((r) => (
          <button
            key={r.key}
            type="button"
            onClick={() => {
              setSelectedRoute(r.key);
              setFeedback(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              selectedRoute === r.key
                ? 'bg-maroon text-white'
                : 'border border-maroon/20 bg-white text-ink hover:bg-cream-dark'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="flex justify-between text-sm font-medium text-ink">
              <span>SEO Title (English) *</span>
              <span className="text-xs text-ink-muted">
                {current.title.en.length}/60 chars
              </span>
            </label>
            <input
              type="text"
              required
              value={current.title.en}
              onChange={(e) =>
                updateCurrent({
                  ...current,
                  title: { ...current.title, en: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="flex justify-between text-sm font-medium text-ink">
              <span>SEO Title (Tamil) *</span>
              <span className="text-xs text-ink-muted">
                {current.title.ta.length} chars
              </span>
            </label>
            <input
              type="text"
              required
              value={current.title.ta}
              onChange={(e) =>
                updateCurrent({
                  ...current,
                  title: { ...current.title, ta: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="flex justify-between text-sm font-medium text-ink">
              <span>Meta Description (English) *</span>
              <span className="text-xs text-ink-muted">
                {current.description.en.length}/160 chars
              </span>
            </label>
            <textarea
              rows={3}
              required
              value={current.description.en}
              onChange={(e) =>
                updateCurrent({
                  ...current,
                  description: { ...current.description, en: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="flex justify-between text-sm font-medium text-ink">
              <span>Meta Description (Tamil) *</span>
              <span className="text-xs text-ink-muted">
                {current.description.ta.length} chars
              </span>
            </label>
            <textarea
              rows={3}
              required
              value={current.description.ta}
              onChange={(e) =>
                updateCurrent({
                  ...current,
                  description: { ...current.description, ta: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Keywords (English, comma-separated)
            </label>
            <input
              type="text"
              value={current.keywords.en}
              onChange={(e) =>
                updateCurrent({
                  ...current,
                  keywords: { ...current.keywords, en: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Keywords (Tamil, comma-separated)
            </label>
            <input
              type="text"
              value={current.keywords.ta}
              onChange={(e) =>
                updateCurrent({
                  ...current,
                  keywords: { ...current.keywords, ta: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
            />
          </div>
        </div>

        <ImageUploadField
          label="Social Sharing (Open Graph) Image"
          value={current.ogImage}
          onChange={(url) => updateCurrent({ ...current, ogImage: url })}
          folder="restaurant"
        />

        <label className="inline-flex items-center gap-2 text-sm font-medium text-leaf-dark">
          <input
            type="checkbox"
            checked={current.isPublished}
            onChange={(e) =>
              updateCurrent({ ...current, isPublished: e.target.checked })
            }
          />
          <span>Publish Custom SEO Metadata (overrides default page SEO)</span>
        </label>

        {/* Live Google Search Result Preview */}
        <div className="rounded-2xl border border-maroon/15 bg-cream/60 p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Google Search Result Preview
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPreviewLocale('en')}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  previewLocale === 'en' ? 'bg-maroon text-white' : 'bg-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setPreviewLocale('ta')}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  previewLocale === 'ta' ? 'bg-maroon text-white' : 'bg-white'
                }`}
              >
                தமிழ்
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="truncate text-xs text-leaf-dark">{previewUrl}</p>
            <p className="mt-1 text-lg font-medium text-[#1a0dab]">
              {current.title[previewLocale] || 'Page Title Preview'}
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              {current.description[previewLocale] ||
                'Meta description preview will appear here.'}
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white hover:bg-maroon-dark disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save & Publish SEO Settings'}
        </button>
      </form>
    </div>
  );
}
