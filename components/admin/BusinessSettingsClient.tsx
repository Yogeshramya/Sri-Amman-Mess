'use client';

import { useState, type FormEvent } from 'react';
import { Eye, MapPin, Phone } from 'lucide-react';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import type { BusinessConfig, DailyHours, DayOfWeek } from '@/config/business';

export interface AdminBusinessSettings {
  name: { en: string; ta: string };
  tagline: { en: string; ta: string };
  description: { en: string; ta: string };
  priceRange: string | null;
  menuPdfUrl: string | null;
  contact: BusinessConfig['contact'];
  address: BusinessConfig['address'];
  geo: BusinessConfig['geo'];
  maps: BusinessConfig['maps'];
  hours: {
    displayWorkingHours: { en: string; ta: string };
    breakfastTimings: { en: string; ta: string };
    lunchTimings: { en: string; ta: string };
    schedule: DailyHours[];
  };
  social: BusinessConfig['social'];
  confirmedFacilities: BusinessConfig['confirmedFacilities'];
  isPublished: boolean;
}

const ALL_DAYS: DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

function ensureFullSchedule(existing: DailyHours[]): DailyHours[] {
  return ALL_DAYS.map((day) => {
    const found = existing.find((s) => s.day === day);
    return (
      found ?? {
        day,
        open: '',
        close: '',
        isClosed: false,
      }
    );
  });
}

export function BusinessSettingsClient({
  initialSettings,
}: {
  initialSettings: AdminBusinessSettings;
}) {
  const [form, setForm] = useState<AdminBusinessSettings>({
    ...initialSettings,
    hours: {
      ...initialSettings.hours,
      schedule: ensureFullSchedule(initialSettings.hours.schedule),
    },
  });
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      // Filter out empty day schedules unless open/close or isClosed is explicitly configured
      const cleanedSchedule = form.hours.schedule.filter(
        (d) => d.isClosed || (Boolean(d.open?.trim()) && Boolean(d.close?.trim()))
      );

      const res = await fetch('/api/admin/business-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          hours: {
            ...form.hours,
            schedule: cleanedSchedule,
          },
        }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save business settings.');
      }

      setFeedback('Business settings saved & all public pages revalidated.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {feedback && (
        <div className="rounded-xl border border-leaf/30 bg-leaf/10 px-4 py-3 text-sm font-medium text-leaf-dark">
          {feedback}
        </div>
      )}

      {/* Identity */}
      <section className="rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-heading text-xl font-bold text-ink">
          Restaurant Identity (English & Tamil)
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Name (English)
            </label>
            <input
              type="text"
              required
              value={form.name.en}
              onChange={(e) =>
                setForm({ ...form, name: { ...form.name, en: e.target.value } })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Name (Tamil)
            </label>
            <input
              type="text"
              required
              value={form.name.ta}
              onChange={(e) =>
                setForm({ ...form, name: { ...form.name, ta: e.target.value } })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Tagline (English)
            </label>
            <input
              type="text"
              required
              value={form.tagline.en}
              onChange={(e) =>
                setForm({
                  ...form,
                  tagline: { ...form.tagline, en: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Tagline (Tamil)
            </label>
            <input
              type="text"
              required
              value={form.tagline.ta}
              onChange={(e) =>
                setForm({
                  ...form,
                  tagline: { ...form.tagline, ta: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Description (English)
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
              Description (Tamil)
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
      </section>

      {/* Contact & Address */}
      <section className="rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-heading text-xl font-bold text-ink">
          Contact & Location Details
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-ink">
              Phone Number
            </label>
            <input
              type="text"
              value={form.contact.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  contact: { ...form.contact, phone: e.target.value },
                })
              }
              placeholder="+91 98..."
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              WhatsApp Number (with country code)
            </label>
            <input
              type="text"
              value={form.contact.whatsapp}
              onChange={(e) =>
                setForm({
                  ...form,
                  contact: { ...form.contact, whatsapp: e.target.value },
                })
              }
              placeholder="9198..."
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">Email</label>
            <input
              type="email"
              value={form.contact.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  contact: { ...form.contact, email: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Full Address (English)
            </label>
            <input
              type="text"
              value={form.address.fullAddress.en}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: {
                    ...form.address,
                    fullAddress: {
                      ...form.address.fullAddress,
                      en: e.target.value,
                    },
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Full Address (Tamil)
            </label>
            <input
              type="text"
              value={form.address.fullAddress.ta}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: {
                    ...form.address,
                    fullAddress: {
                      ...form.address.fullAddress,
                      ta: e.target.value,
                    },
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
            />
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-ink">Street</label>
            <input
              type="text"
              value={form.address.street}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: { ...form.address, street: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink">Locality</label>
            <input
              type="text"
              value={form.address.locality}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: { ...form.address, locality: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink">City</label>
            <input
              type="text"
              value={form.address.city}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: { ...form.address, city: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink">District</label>
            <input
              type="text"
              value={form.address.district}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: { ...form.address, district: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink">PIN Code</label>
            <input
              type="text"
              value={form.address.postalCode}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: { ...form.address, postalCode: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Latitude
            </label>
            <input
              type="number"
              step="any"
              value={form.geo.latitude ?? ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  geo: {
                    ...form.geo,
                    latitude:
                      e.target.value === '' ? null : Number(e.target.value),
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Longitude
            </label>
            <input
              type="number"
              step="any"
              value={form.geo.longitude ?? ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  geo: {
                    ...form.geo,
                    longitude:
                      e.target.value === '' ? null : Number(e.target.value),
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      {/* Google Maps & Reviews */}
      <section className="rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-heading text-xl font-bold text-ink">
          Google Maps & Reviews Links
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Google Maps Directions URL
            </label>
            <input
              type="url"
              value={form.maps.googleMapsUrl}
              onChange={(e) =>
                setForm({
                  ...form,
                  maps: { ...form.maps, googleMapsUrl: e.target.value },
                })
              }
              placeholder="https://maps.app.goo.gl/..."
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Google Maps Embed URL (iframe src)
            </label>
            <input
              type="url"
              value={form.maps.googleMapsEmbedUrl}
              onChange={(e) =>
                setForm({
                  ...form,
                  maps: { ...form.maps, googleMapsEmbedUrl: e.target.value },
                })
              }
              placeholder="https://www.google.com/maps/embed?pb=..."
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Google Business Profile URL
            </label>
            <input
              type="url"
              value={form.maps.googleBusinessProfileUrl}
              onChange={(e) =>
                setForm({
                  ...form,
                  maps: {
                    ...form.maps,
                    googleBusinessProfileUrl: e.target.value,
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Write Google Review URL
            </label>
            <input
              type="url"
              value={form.maps.googleReviewUrl}
              onChange={(e) =>
                setForm({
                  ...form,
                  maps: { ...form.maps, googleReviewUrl: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      {/* Opening Hours & Asia/Kolkata Schedule */}
      <section className="rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-heading text-xl font-bold text-ink">
          Opening Hours (Asia/Kolkata IST)
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">
              Working Hours Display (English)
            </label>
            <input
              type="text"
              value={form.hours.displayWorkingHours.en}
              onChange={(e) =>
                setForm({
                  ...form,
                  hours: {
                    ...form.hours,
                    displayWorkingHours: {
                      ...form.hours.displayWorkingHours,
                      en: e.target.value,
                    },
                  },
                })
              }
              placeholder="Mon–Sun: 7:00 AM – 4:00 PM"
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Working Hours Display (Tamil)
            </label>
            <input
              type="text"
              value={form.hours.displayWorkingHours.ta}
              onChange={(e) =>
                setForm({
                  ...form,
                  hours: {
                    ...form.hours,
                    displayWorkingHours: {
                      ...form.hours.displayWorkingHours,
                      ta: e.target.value,
                    },
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Breakfast Timings (English)
            </label>
            <input
              type="text"
              value={form.hours.breakfastTimings.en}
              onChange={(e) =>
                setForm({
                  ...form,
                  hours: {
                    ...form.hours,
                    breakfastTimings: {
                      ...form.hours.breakfastTimings,
                      en: e.target.value,
                    },
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Breakfast Timings (Tamil)
            </label>
            <input
              type="text"
              value={form.hours.breakfastTimings.ta}
              onChange={(e) =>
                setForm({
                  ...form,
                  hours: {
                    ...form.hours,
                    breakfastTimings: {
                      ...form.hours.breakfastTimings,
                      ta: e.target.value,
                    },
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Lunch Timings (English)
            </label>
            <input
              type="text"
              value={form.hours.lunchTimings.en}
              onChange={(e) =>
                setForm({
                  ...form,
                  hours: {
                    ...form.hours,
                    lunchTimings: {
                      ...form.hours.lunchTimings,
                      en: e.target.value,
                    },
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Lunch Timings (Tamil)
            </label>
            <input
              type="text"
              value={form.hours.lunchTimings.ta}
              onChange={(e) =>
                setForm({
                  ...form,
                  hours: {
                    ...form.hours,
                    lunchTimings: {
                      ...form.hours.lunchTimings,
                      ta: e.target.value,
                    },
                  },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 font-tamil text-sm"
            />
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Daily Live Open/Closed Schedule (24-hour HH:mm)
          </p>
          <div className="grid gap-2">
            {form.hours.schedule.map((entry, idx) => (
              <div
                key={entry.day}
                className="flex flex-wrap items-center gap-3 rounded-xl bg-cream/60 px-3.5 py-2 text-sm"
              >
                <span className="w-24 font-semibold capitalize text-ink">
                  {entry.day}
                </span>
                <input
                  type="text"
                  placeholder="07:00"
                  disabled={entry.isClosed}
                  value={entry.open ?? ''}
                  onChange={(e) => {
                    const next = [...form.hours.schedule];
                    next[idx] = { ...entry, open: e.target.value };
                    setForm({ ...form, hours: { ...form.hours, schedule: next } });
                  }}
                  className="w-24 rounded-lg border border-maroon/20 bg-white px-2.5 py-1 text-xs disabled:opacity-50"
                />
                <span>to</span>
                <input
                  type="text"
                  placeholder="16:00"
                  disabled={entry.isClosed}
                  value={entry.close ?? ''}
                  onChange={(e) => {
                    const next = [...form.hours.schedule];
                    next[idx] = { ...entry, close: e.target.value };
                    setForm({ ...form, hours: { ...form.hours, schedule: next } });
                  }}
                  className="w-24 rounded-lg border border-maroon/20 bg-white px-2.5 py-1 text-xs disabled:opacity-50"
                />
                <label className="inline-flex items-center gap-1.5 text-xs">
                  <input
                    type="checkbox"
                    checked={entry.isClosed}
                    onChange={(e) => {
                      const next = [...form.hours.schedule];
                      next[idx] = { ...entry, isClosed: e.target.checked };
                      setForm({
                        ...form,
                        hours: { ...form.hours, schedule: next },
                      });
                    }}
                  />
                  <span>Closed</span>
                </label>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu PDF, Social, Facilities & Publish */}
      <section className="rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-8 space-y-5">
        <h2 className="font-heading text-xl font-bold text-ink">
          Menu PDF, Social Links & Confirmed Facilities
        </h2>

        <ImageUploadField
          label="Downloadable Menu PDF (Optional — uploads to Cloudflare R2)"
          value={form.menuPdfUrl ?? ''}
          onChange={(url) => setForm({ ...form, menuPdfUrl: url || null })}
          folder="documents"
          accept="application/pdf"
          isPdf
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-ink">
              Instagram URL
            </label>
            <input
              type="url"
              value={form.social.instagram}
              onChange={(e) =>
                setForm({
                  ...form,
                  social: { ...form.social, instagram: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Facebook URL
            </label>
            <input
              type="url"
              value={form.social.facebook}
              onChange={(e) =>
                setForm({
                  ...form,
                  social: { ...form.social, facebook: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              YouTube URL
            </label>
            <input
              type="url"
              value={form.social.youtube}
              onChange={(e) =>
                setForm({
                  ...form,
                  social: { ...form.social, youtube: e.target.value },
                })
              }
              className="mt-1 w-full rounded-xl border border-maroon/20 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-5 rounded-2xl bg-cream/60 p-4 text-sm">
          <label className="inline-flex items-center gap-2 font-medium">
            <input
              type="checkbox"
              checked={form.confirmedFacilities.takeaway}
              onChange={(e) =>
                setForm({
                  ...form,
                  confirmedFacilities: {
                    ...form.confirmedFacilities,
                    takeaway: e.target.checked,
                  },
                })
              }
            />
            <span>Confirmed Takeaway</span>
          </label>
          <label className="inline-flex items-center gap-2 font-medium">
            <input
              type="checkbox"
              checked={form.confirmedFacilities.parking}
              onChange={(e) =>
                setForm({
                  ...form,
                  confirmedFacilities: {
                    ...form.confirmedFacilities,
                    parking: e.target.checked,
                  },
                })
              }
            />
            <span>Confirmed Parking</span>
          </label>
          <label className="inline-flex items-center gap-2 font-medium text-leaf-dark">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) =>
                setForm({ ...form, isPublished: e.target.checked })
              }
            />
            <span>Publish Settings Live</span>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-maroon-dark disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save & Publish Business Settings'}
          </button>

          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-maroon/25 bg-cream px-5 py-3 text-sm font-semibold text-maroon"
          >
            <Eye className="h-4 w-4" />
            <span>Preview Business Card</span>
          </button>
        </div>

        {showPreview && (
          <div className="mt-4 rounded-2xl border border-gold/50 bg-cream p-5 space-y-2 text-sm">
            <p className="font-heading text-lg font-bold text-ink">
              {form.name.en} ({form.name.ta})
            </p>
            <p className="text-ink-muted">{form.description.en}</p>
            {form.address.fullAddress.en && (
              <p className="flex items-center gap-2 text-ink">
                <MapPin className="h-4 w-4 text-maroon" />
                <span>{form.address.fullAddress.en}</span>
              </p>
            )}
            {form.contact.phone && (
              <p className="flex items-center gap-2 text-ink">
                <Phone className="h-4 w-4 text-maroon" />
                <span>{form.contact.phone}</span>
              </p>
            )}
          </div>
        )}
      </section>
    </form>
  );
}
