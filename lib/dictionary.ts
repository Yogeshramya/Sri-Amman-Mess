import en from '@/dictionaries/en.json';
import ta from '@/dictionaries/ta.json';
import type { Locale } from '@/types';

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  ta,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] || dictionaries.en;
}
