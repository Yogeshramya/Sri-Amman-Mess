import { revalidatePath } from 'next/cache';

const PUBLIC_SUBROUTES = [
  '',
  '/breakfast',
  '/veg-meals',
  '/non-veg-meals',
  '/fish-fry',
  '/menu',
  '/about',
  '/gallery',
  '/contact',
  '/privacy-policy',
];

/**
 * Revalidates all localized public routes and XML sitemap after admin edits.
 */
export function revalidatePublicPages(): void {
  revalidatePath('/en', 'layout');
  revalidatePath('/ta', 'layout');
  for (const sub of PUBLIC_SUBROUTES) {
    revalidatePath(`/en${sub}`);
    revalidatePath(`/ta${sub}`);
  }
  revalidatePath('/sitemap.xml');
}
