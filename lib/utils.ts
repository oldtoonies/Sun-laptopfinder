import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format price with currency symbol from currency code (e.g. GBP -> £). */
export function formatPrice(price: number, currency?: string | null): string {
  const code = (currency || 'GBP').toUpperCase();
  const symbols: Record<string, string> = {
    GBP: '£',
    USD: '$',
    EUR: '€',
  };
  const symbol = symbols[code] ?? code + ' ';
  return `${symbol}${price.toLocaleString()}`;
}

/**
 * Build display title: use title only, stripping leading duplicate brand when present.
 * e.g. "ASUS ASUS TUF Gaming F16" + brand "ASUS" -> "ASUS TUF Gaming F16"
 */
export function displayTitle(title: string, brand?: string | null): string {
  const t = title.trim();
  if (!brand?.trim()) return t;
  const b = brand.trim();
  const lower = t.toLowerCase();
  const brandLower = b.toLowerCase() + ' ';
  if (lower.startsWith(brandLower + brandLower)) {
    return t.slice(b.length + 1).trim();
  }
  return t;
}

export type EssentialSpec = { label: string; value: string };

/**
 * Pick 5–6 essential specs for listing cards. Order: RAM, CPU, GPU, Storage, Screen, Refresh.
 * Fills with fallbacks (battery, weight, OS, model, category) so we never show empty and always show 5–6.
 */
export function getEssentialSpecs(item: {
  ramGb?: number | null;
  cpuModel?: string | null;
  gpuModel?: string | null;
  storageGb?: number | null;
  storageType?: string | null;
  screenSizeIn?: number | null;
  refreshRateHz?: number | null;
  batteryHours?: number | null;
  weightKg?: number | null;
  os?: string | null;
  model?: string | null;
  category?: string | null;
}): EssentialSpec[] {
  const specs: EssentialSpec[] = [];
  if (item.ramGb != null) specs.push({ label: 'RAM', value: `${item.ramGb} GB` });
  if (item.cpuModel) specs.push({ label: 'CPU', value: item.cpuModel });
  if (item.gpuModel) specs.push({ label: 'GPU', value: item.gpuModel });
  const storageVal = [item.storageGb != null ? `${item.storageGb} GB` : null, item.storageType].filter(Boolean).join(' ');
  if (storageVal) specs.push({ label: 'Storage', value: storageVal });
  if (item.screenSizeIn != null) specs.push({ label: 'Screen', value: `${item.screenSizeIn}"` });
  if (item.refreshRateHz != null) specs.push({ label: 'Refresh', value: `${item.refreshRateHz} Hz` });
  const fallbacks: EssentialSpec[] = [];
  if (item.batteryHours != null) fallbacks.push({ label: 'Battery', value: `${item.batteryHours} h` });
  if (item.weightKg != null) fallbacks.push({ label: 'Weight', value: `${item.weightKg} kg` });
  if (item.os) fallbacks.push({ label: 'OS', value: item.os });
  if (item.model) fallbacks.push({ label: 'Model', value: item.model });
  if (item.category) fallbacks.push({ label: 'Category', value: item.category });
  for (const fb of fallbacks) {
    if (specs.length >= 6) break;
    specs.push(fb);
  }
  return specs.slice(0, 6);
}
