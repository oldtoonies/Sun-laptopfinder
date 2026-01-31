import { LaptopsQuery } from './api';

/**
 * Parse URL search params into LaptopsQuery
 */
export function parseSearchParams(searchParams: URLSearchParams): LaptopsQuery {
  const query: LaptopsQuery = {};

  const page = searchParams.get('page');
  if (page) query.page = parseInt(page, 10);

  const pageSize = searchParams.get('pageSize');
  if (pageSize) query.pageSize = parseInt(pageSize, 10);

  const sort = searchParams.get('sort');
  if (sort && isValidSort(sort)) query.sort = sort;

  const q = searchParams.get('q');
  if (q) query.q = q;

  // Array params
  query.brand = searchParams.getAll('brand');
  query.category = searchParams.getAll('category');
  query.cpuBrand = searchParams.getAll('cpuBrand');
  query.cpuModel = searchParams.getAll('cpuModel');
  query.gpuBrand = searchParams.getAll('gpuBrand');
  query.gpuModel = searchParams.getAll('gpuModel');
  query.ramGb = searchParams.getAll('ramGb');
  query.ports = searchParams.getAll('ports');
  query.features = searchParams.getAll('features');

  // Range params
  const priceMin = searchParams.get('price_min');
  if (priceMin) query.price_min = parseFloat(priceMin);
  const priceMax = searchParams.get('price_max');
  if (priceMax) query.price_max = parseFloat(priceMax);

  const storageMin = searchParams.get('storageGb_min');
  if (storageMin) query.storageGb_min = parseFloat(storageMin);
  const storageMax = searchParams.get('storageGb_max');
  if (storageMax) query.storageGb_max = parseFloat(storageMax);

  const screenMin = searchParams.get('screenSizeIn_min');
  if (screenMin) query.screenSizeIn_min = parseFloat(screenMin);
  const screenMax = searchParams.get('screenSizeIn_max');
  if (screenMax) query.screenSizeIn_max = parseFloat(screenMax);

  const batteryMin = searchParams.get('batteryHours_min');
  if (batteryMin) query.batteryHours_min = parseFloat(batteryMin);
  const batteryMax = searchParams.get('batteryHours_max');
  if (batteryMax) query.batteryHours_max = parseFloat(batteryMax);

  const weightMin = searchParams.get('weightKg_min');
  if (weightMin) query.weightKg_min = parseFloat(weightMin);
  const weightMax = searchParams.get('weightKg_max');
  if (weightMax) query.weightKg_max = parseFloat(weightMax);

  return query;
}

/**
 * Build URL search params from LaptopsQuery
 */
export function buildSearchParams(query: LaptopsQuery): URLSearchParams {
  const params = new URLSearchParams();

  if (query.page != null && query.page > 1) params.set('page', String(query.page));
  if (query.pageSize != null && query.pageSize !== 24) params.set('pageSize', String(query.pageSize));
  if (query.sort && query.sort !== 'newest') params.set('sort', query.sort);
  if (query.q?.trim()) params.set('q', query.q.trim());

  // Array params
  if (query.brand?.length) query.brand.forEach(v => params.append('brand', v));
  if (query.category?.length) query.category.forEach(v => params.append('category', v));
  if (query.cpuBrand?.length) query.cpuBrand.forEach(v => params.append('cpuBrand', v));
  if (query.cpuModel?.length) query.cpuModel.forEach(v => params.append('cpuModel', v));
  if (query.gpuBrand?.length) query.gpuBrand.forEach(v => params.append('gpuBrand', v));
  if (query.gpuModel?.length) query.gpuModel.forEach(v => params.append('gpuModel', v));
  if (query.ramGb?.length) query.ramGb.forEach(v => params.append('ramGb', v));
  if (query.ports?.length) query.ports.forEach(v => params.append('ports', v));
  if (query.features?.length) query.features.forEach(v => params.append('features', v));

  // Range params
  if (query.price_min != null) params.set('price_min', String(query.price_min));
  if (query.price_max != null) params.set('price_max', String(query.price_max));
  if (query.storageGb_min != null) params.set('storageGb_min', String(query.storageGb_min));
  if (query.storageGb_max != null) params.set('storageGb_max', String(query.storageGb_max));
  if (query.screenSizeIn_min != null) params.set('screenSizeIn_min', String(query.screenSizeIn_min));
  if (query.screenSizeIn_max != null) params.set('screenSizeIn_max', String(query.screenSizeIn_max));
  if (query.batteryHours_min != null) params.set('batteryHours_min', String(query.batteryHours_min));
  if (query.batteryHours_max != null) params.set('batteryHours_max', String(query.batteryHours_max));
  if (query.weightKg_min != null) params.set('weightKg_min', String(query.weightKg_min));
  if (query.weightKg_max != null) params.set('weightKg_max', String(query.weightKg_max));

  return params;
}

function isValidSort(sort: string): sort is LaptopsQuery['sort'] {
  return ['newest', 'price_asc', 'price_desc', 'battery_desc', 'weight_asc'].includes(sort);
}
