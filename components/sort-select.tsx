'use client';

import type { LaptopsQuery } from '@/lib/api';

interface SortSelectProps {
  value: LaptopsQuery['sort'];
  onChange: (sort: LaptopsQuery['sort']) => void;
}

const sortOptions: Array<{ value: LaptopsQuery['sort']; label: string }> = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'battery_desc', label: 'Battery Life: High to Low' },
  { value: 'weight_asc', label: 'Weight: Light to Heavy' },
];

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="text-sm font-medium whitespace-nowrap">
        Sort by:
      </label>
      <select
        id="sort"
        value={value || 'newest'}
        onChange={(e) => onChange(e.target.value as LaptopsQuery['sort'])}
        className="px-3 py-1.5 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
