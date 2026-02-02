// API client for laptop data
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3000";

export type FilterOption = { value: string; count: number };

export type ApiFilter =
  | { key: string; label: string; type: "SELECT"; values: FilterOption[] }
  | { key: string; label: string; type: "MULTISELECT"; values: FilterOption[] }
  | { key: string; label: string; type: "RANGE"; min?: number; max?: number };

export type LaptopListItem = {
  id: string;
  slug: string;
  brand: string;
  model: string;
  title: string;
  category: string;
  price: number | null;
  currency: string;
  primaryImageUrl: string;
  ramGb: number | null;
  storageGb: number | null;
  storageType: string | null;
  screenSizeIn: number | null;
  screenResolution: string | null;
  refreshRateHz: number | null;
  cpuModel: string | null;
  gpuModel: string | null;
  batteryHours: number | null;
  weightKg: number | null;
  os: string | null;
};

export type LaptopsResponse = {
  items: LaptopListItem[];
  pagination: { total: number; page: number; pageSize: number; totalPages: number };
  appliedFilters: Record<string, string | string[] | number | number[] | undefined>;
};

export type LaptopDetail = LaptopListItem & {
  description: string | null;
  cpuBrand: string | null;
  gpuBrand: string | null;
  batteryHours: number | null;
  weightKg: number | null;
  ports: string[];
  features: string[];
  os: string | null;
  additionalImages: string[];
  affiliateUrl: string | null;
  relatedLaptops: LaptopListItem[];
  seo: {
    metaTitle: string | null;
    metaDescription: string | null;
    canonicalUrl: string | null;
    structuredDataHints: Record<string, unknown> | null;
  };
};

export type LaptopsQuery = {
  page?: number;
  pageSize?: number;
  sort?: "newest" | "price_asc" | "price_desc" | "battery_desc" | "weight_asc";
  q?: string;
  brand?: string[];
  category?: string[];
  cpuBrand?: string[];
  cpuModel?: string[];
  gpuBrand?: string[];
  gpuModel?: string[];
  ramGb?: string[];
  storageGb_min?: number;
  storageGb_max?: number;
  price_min?: number;
  price_max?: number;
  screenSizeIn_min?: number;
  screenSizeIn_max?: number;
  batteryHours_min?: number;
  batteryHours_max?: number;
  weightKg_min?: number;
  weightKg_max?: number;
  ports?: string[];
  features?: string[];
};

export async function getFilters(): Promise<ApiFilter[]> {
  const res = await fetch(`${API_BASE}/v1/filters`, {
    next: { revalidate: 600 }, // 10 min cache
  });
  if (!res.ok) {
    console.error("[v0] Failed to load filters:", res.status, res.statusText);
    throw new Error("Failed to load filters");
  }
  return res.json();
}

export async function getLaptops(query: LaptopsQuery): Promise<LaptopsResponse> {
  const search = buildLaptopsQuery(query);
  const res = await fetch(`${API_BASE}/v1/laptops${search}`, {
    next: { revalidate: 180 }, // 3 min cache
  });
  if (!res.ok) {
    console.error("[v0] Failed to load laptops:", res.status, res.statusText);
    throw new Error("Failed to load laptops");
  }
  return res.json();
}

export async function getLaptop(slug: string): Promise<LaptopDetail> {
  const res = await fetch(`${API_BASE}/v1/laptops/${slug}`, {
    next: { revalidate: 1800 }, // 30 min cache
  });
  if (res.status === 404) {
    throw new Error("Laptop not found");
  }
  if (!res.ok) {
    console.error("[v0] Failed to load laptop:", res.status, res.statusText);
    throw new Error("Failed to load laptop");
  }
  return res.json();
}

function buildLaptopsQuery(query: LaptopsQuery): string {
  const params = new URLSearchParams();

  if (query.page != null && query.page > 1) params.set("page", String(query.page));
  if (query.pageSize != null && query.pageSize !== 24) params.set("pageSize", String(query.pageSize));
  if (query.sort && query.sort !== "newest") params.set("sort", query.sort);
  if (query.q?.trim()) params.set("q", query.q.trim());

  const arrayKeys: (keyof LaptopsQuery)[] = [
    "brand", "category", "cpuBrand", "cpuModel", "gpuBrand", "gpuModel",
    "ramGb", "ports", "features"
  ];
  for (const key of arrayKeys) {
    const val = query[key];
    if (Array.isArray(val) && val.length) val.forEach((v) => params.append(key, v));
  }

  const rangeKeys: [keyof LaptopsQuery, string][] = [
    ["storageGb_min", "storageGb_min"], ["storageGb_max", "storageGb_max"],
    ["price_min", "price_min"], ["price_max", "price_max"],
    ["screenSizeIn_min", "screenSizeIn_min"], ["screenSizeIn_max", "screenSizeIn_max"],
    ["batteryHours_min", "batteryHours_min"], ["batteryHours_max", "batteryHours_max"],
    ["weightKg_min", "weightKg_min"], ["weightKg_max", "weightKg_max"],
  ];
  for (const [qk, param] of rangeKeys) {
    const v = query[qk as keyof LaptopsQuery];
    if (typeof v === "number") params.set(param, String(v));
  }

  const s = params.toString();
  return s ? `?${s}` : "";
}
