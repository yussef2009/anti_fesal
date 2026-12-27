import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const STORAGE_KEYS = {
  user: 'antifesal_user',
  token: 'antifesal_token',
  captainToken: 'antifesal_captain_token',
  adminToken: 'antifesal_admin_token',
  lang: 'antifesal_lang',
  theme: 'antifesal_theme',
  favorites: 'antifesal_favorites',
  viewMode: 'antifesal_view_mode',
  district: 'antifesal_district',
  notify: 'antifesal_notify',
  pendingAppUserId: 'antifesal_pending_app_user_id',
  checklistPrefix: 'antifesal_inspect_',
} as const;

export const GRADE_MULTIPLIERS: Record<string, number> = {
  A: 1.0,
  B: 0.8,
  C: 0.6,
  D: 0.35,
};

export const ALEXANDRIA_DISTRICTS = [
  'El-Attarine',
  'El-Mansheya',
  'Sidi Beshr',
  'Moharam Bek',
  'Smouha',
  'Miami',
  'Loran',
  'Gleem',
  'Roushdy',
] as const;

export const CATEGORIES = ['Appliances', 'Electronics', 'Furniture'] as const;

export const PLACEHOLDER_IMG = '/placeholder.jpg';

export const FALLBACK_SVG_URI =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
      '<rect width="100%" height="100%" fill="#EEF2F6"/>' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#64748B">Anti-Fesal</text>' +
      '</svg>'
  );

export type Lang = 'ar' | 'en';
export type Theme = 'light' | 'dark';

export function formatNum(num: number | string | null | undefined, lang: Lang = 'ar'): string {
  const locale = lang === 'en' ? 'en-US' : 'ar-EG';
  return Number(num || 0).toLocaleString(locale);
}

export function formatEGP(num: number | string | null | undefined, lang: Lang = 'ar'): string {
  const unit = lang === 'en' ? 'EGP' : 'ج.م';
  return `${formatNum(num, lang)} ${unit}`;
}

export function safeParseJSON<T>(raw: string | null, fallback: T): T {
  try {
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function resolveItemImages(item: {
  image_url?: string | null;
  image_urls?: string[] | null;
}): string[] {
  const urls: string[] = [];
  if (Array.isArray(item.image_urls)) {
    for (const u of item.image_urls) {
      if (u && typeof u === 'string' && !urls.includes(u)) urls.push(u);
    }
  }
  if (item.image_url && typeof item.image_url === 'string' && !urls.includes(item.image_url)) {
    urls.unshift(item.image_url);
  }
  return urls.length > 0 ? urls : [PLACEHOLDER_IMG];
}
