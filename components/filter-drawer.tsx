'use client';

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal } from 'lucide-react';
import { FilterSidebar } from './filter-sidebar';
import type { ApiFilter, LaptopsQuery } from '@/lib/api';

interface FilterDrawerProps {
  filters: ApiFilter[];
  activeFilters: LaptopsQuery;
  onFilterChange: (query: Partial<LaptopsQuery>) => void;
  onClearAll: () => void;
  activeFilterCount: number;
}

export function FilterDrawer({ filters, activeFilters, onFilterChange, onClearAll, activeFilterCount }: FilterDrawerProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="relative">
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-semibold rounded-full bg-accent text-accent-foreground">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-full sm:w-80 overflow-y-auto">
        <SheetHeader className="mb-4">
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <FilterSidebar
          filters={filters}
          activeFilters={activeFilters}
          onFilterChange={onFilterChange}
          onClearAll={onClearAll}
        />
      </SheetContent>
    </Sheet>
  );
}
