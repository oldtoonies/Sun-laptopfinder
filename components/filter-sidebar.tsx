'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import type { ApiFilter, LaptopsQuery } from '@/lib/api';

interface FilterSidebarProps {
  filters: ApiFilter[];
  activeFilters: LaptopsQuery;
  onFilterChange: (query: Partial<LaptopsQuery>) => void;
  onClearAll: () => void;
}

export function FilterSidebar({ filters, activeFilters, onFilterChange, onClearAll }: FilterSidebarProps) {
  const hasActiveFilters = Object.keys(activeFilters).some(key => {
    const val = activeFilters[key as keyof LaptopsQuery];
    return val != null && (Array.isArray(val) ? val.length > 0 : true);
  });

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="sticky top-20 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Filters</h2>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onClearAll} className="h-8 text-xs">
              Clear All
            </Button>
          )}
        </div>

        <div className="space-y-4">
          {filters.map((filter) => (
            <FilterSection
              key={filter.key}
              filter={filter}
              activeFilters={activeFilters}
              onFilterChange={onFilterChange}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

function FilterSection({
  filter,
  activeFilters,
  onFilterChange,
}: {
  filter: ApiFilter;
  activeFilters: LaptopsQuery;
  onFilterChange: (query: Partial<LaptopsQuery>) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (filter.type === 'SELECT' || filter.type === 'MULTISELECT') {
    const currentValues = (activeFilters[filter.key as keyof LaptopsQuery] as string[]) || [];
    const isMulti = filter.type === 'MULTISELECT';

    return (
      <Card className="p-4 border-border">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-sm font-medium mb-3"
        >
          <span>{filter.label}</span>
          <span className="text-muted-foreground">{isExpanded ? '−' : '+'}</span>
        </button>

        {isExpanded && (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {filter.values.map((option) => {
              const isSelected = currentValues.includes(option.value);

              return (
                <label
                  key={option.value}
                  className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 p-1.5 rounded transition-colors"
                >
                  <input
                    type={isMulti ? 'checkbox' : 'radio'}
                    name={filter.key}
                    value={option.value}
                    checked={isSelected}
                    onChange={(e) => {
                      if (isMulti) {
                        const newValues = e.target.checked
                          ? [...currentValues, option.value]
                          : currentValues.filter((v) => v !== option.value);
                        onFilterChange({ [filter.key]: newValues });
                      } else {
                        onFilterChange({ [filter.key]: [option.value] });
                      }
                    }}
                    className="flex-shrink-0"
                  />
                  <span className="text-sm flex-1 min-w-0 truncate">{option.value}</span>
                  <Badge variant="secondary" className="text-xs flex-shrink-0">
                    {option.count}
                  </Badge>
                </label>
              );
            })}
          </div>
        )}
      </Card>
    );
  }

  if (filter.type === 'RANGE') {
    const minKey = `${filter.key}_min` as keyof LaptopsQuery;
    const maxKey = `${filter.key}_max` as keyof LaptopsQuery;
    const currentMin = activeFilters[minKey] as number | undefined;
    const currentMax = activeFilters[maxKey] as number | undefined;

    return (
      <Card className="p-4 border-border">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-sm font-medium mb-3"
        >
          <span>{filter.label}</span>
          <span className="text-muted-foreground">{isExpanded ? '−' : '+'}</span>
        </button>

        {isExpanded && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Min</label>
                <input
                  type="number"
                  placeholder={String(filter.min ?? 0)}
                  value={currentMin ?? ''}
                  onChange={(e) => {
                    const val = e.target.value ? parseFloat(e.target.value) : undefined;
                    onFilterChange({ [minKey]: val });
                  }}
                  className="w-full px-2 py-1.5 text-sm border border-input rounded-md bg-background"
                  min={filter.min}
                  max={filter.max}
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Max</label>
                <input
                  type="number"
                  placeholder={String(filter.max ?? 0)}
                  value={currentMax ?? ''}
                  onChange={(e) => {
                    const val = e.target.value ? parseFloat(e.target.value) : undefined;
                    onFilterChange({ [maxKey]: val });
                  }}
                  className="w-full px-2 py-1.5 text-sm border border-input rounded-md bg-background"
                  min={filter.min}
                  max={filter.max}
                />
              </div>
            </div>
            {(currentMin != null || currentMax != null) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onFilterChange({ [minKey]: undefined, [maxKey]: undefined })}
                className="w-full h-7 text-xs"
              >
                <X className="h-3 w-3 mr-1" />
                Clear
              </Button>
            )}
          </div>
        )}
      </Card>
    );
  }

  return null;
}
