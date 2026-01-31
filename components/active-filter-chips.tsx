'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import type { LaptopsQuery } from '@/lib/api';

interface ActiveFilterChipsProps {
  activeFilters: LaptopsQuery;
  onRemoveFilter: (key: keyof LaptopsQuery, value?: string) => void;
  onClearAll: () => void;
}

export function ActiveFilterChips({ activeFilters, onRemoveFilter, onClearAll }: ActiveFilterChipsProps) {
  const chips: Array<{ key: keyof LaptopsQuery; label: string; value?: string }> = [];

  // Array filters
  const arrayKeys: Array<keyof LaptopsQuery> = [
    'brand', 'category', 'cpuBrand', 'cpuModel', 'gpuBrand', 'gpuModel', 
    'ramGb', 'ports', 'features'
  ];
  
  for (const key of arrayKeys) {
    const values = activeFilters[key];
    if (Array.isArray(values) && values.length > 0) {
      values.forEach(value => {
        chips.push({ key, label: `${formatKey(key)}: ${value}`, value });
      });
    }
  }

  // Range filters
  const rangeKeys: Array<[keyof LaptopsQuery, keyof LaptopsQuery, string]> = [
    ['price_min', 'price_max', 'Price'],
    ['storageGb_min', 'storageGb_max', 'Storage'],
    ['screenSizeIn_min', 'screenSizeIn_max', 'Screen Size'],
    ['batteryHours_min', 'batteryHours_max', 'Battery'],
    ['weightKg_min', 'weightKg_max', 'Weight'],
  ];

  for (const [minKey, maxKey, label] of rangeKeys) {
    const min = activeFilters[minKey];
    const max = activeFilters[maxKey];
    if (min != null || max != null) {
      const rangeLabel = `${label}: ${min ?? ''}–${max ?? ''}`;
      chips.push({ key: minKey, label: rangeLabel });
    }
  }

  // Search query
  if (activeFilters.q) {
    chips.push({ key: 'q', label: `Search: "${activeFilters.q}"` });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip, idx) => (
        <Badge
          key={`${chip.key}-${chip.value || idx}`}
          variant="secondary"
          className="pl-3 pr-2 py-1.5 gap-1.5"
        >
          <span className="text-sm">{chip.label}</span>
          <button
            onClick={() => onRemoveFilter(chip.key, chip.value)}
            className="hover:bg-muted rounded-sm p-0.5 transition-colors"
            aria-label={`Remove ${chip.label}`}
          >
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}
      <Button variant="ghost" size="sm" onClick={onClearAll} className="h-8">
        Clear All
      </Button>
    </div>
  );
}

function formatKey(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
}
