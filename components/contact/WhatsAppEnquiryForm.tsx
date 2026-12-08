'use client';

import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import { trackEvent } from '@/lib/analytics';
import type { Dictionary } from '@/lib/dictionary';
import { buildWhatsAppHref, hasWhatsApp } from '@/lib/utils';
import type { Locale } from '@/types';

interface WhatsAppEnquiryFormProps {
  locale: Locale;
  dict: Dictionary;
  config?: BusinessConfig;
}

export function WhatsAppEnquiryForm({
  locale,
  dict,
  config = defaultBusinessConfig,
}: WhatsAppEnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const whatsappEnabled = hasWhatsApp(config);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!whatsappEnabled) return;

    const lines = [
      `Hello ${config.name.en},`,
      name.trim() ? `Name: ${name.trim()}` : '',
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      message.trim() ? `Enquiry: ${message.trim()}` : '',
    ].filter(Boolean);

    const url = buildWhatsAppHref(config.contact.whatsapp, lines.join('\n'));
    if (!url) return;

    trackEvent('click_whatsapp', { locale, placement: 'contact_form' });
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-maroon/12 bg-white p-6 shadow-card sm:p-8"
    >
      <div>
        <h2 className="font-heading text-2xl font-bold text-ink">
          {dict.contactPage.formHeading}
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          {dict.contactPage.formDescription}
        </p>
      </div>

      <div>
        <label
          htmlFor="enquiry-name"
          className="block text-sm font-medium text-ink"
        >
          {dict.contactPage.nameLabel}
        </label>
        <input
          id="enquiry-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={dict.contactPage.namePlaceholder}
          className="mt-1.5 w-full rounded-xl border border-maroon/20 bg-cream/30 px-4 py-2.5 text-sm text-ink focus:border-maroon focus:bg-white focus:outline-none focus:ring-2 focus:ring-maroon/20"
        />
      </div>

      <div>
        <label
          htmlFor="enquiry-phone"
          className="block text-sm font-medium text-ink"
        >
          {dict.contactPage.phoneLabel}
        </label>
        <input
          id="enquiry-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={dict.contactPage.phonePlaceholder}
          className="mt-1.5 w-full rounded-xl border border-maroon/20 bg-cream/30 px-4 py-2.5 text-sm text-ink focus:border-maroon focus:bg-white focus:outline-none focus:ring-2 focus:ring-maroon/20"
        />
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-sm font-medium text-ink"
        >
          {dict.contactPage.messageLabel}
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={dict.contactPage.messagePlaceholder}
          className="mt-1.5 w-full rounded-xl border border-maroon/20 bg-cream/30 px-4 py-2.5 text-sm text-ink focus:border-maroon focus:bg-white focus:outline-none focus:ring-2 focus:ring-maroon/20"
        />
      </div>

      {!whatsappEnabled && (
        <p className="rounded-xl border border-gold/40 bg-cream p-3 text-xs text-ink-muted">
          {dict.contactPage.whatsappNotConfigured}
        </p>
      )}

      <button
        type="submit"
        disabled={!whatsappEnabled}
        aria-disabled={!whatsappEnabled}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-leaf-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf disabled:cursor-not-allowed disabled:bg-ink/15 disabled:text-ink/50"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>{dict.contactPage.submitWhatsapp}</span>
      </button>
    </form>
  );
}
