'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { FilterSidebar } from '@/components/filter-sidebar';
import { FilterDrawer } from '@/components/filter-drawer';
import { LaptopCard } from '@/components/laptop-card';
import { ActiveFilterChips } from '@/components/active-filter-chips';
import { Pagination } from '@/components/pagination';
import { SortSelect } from '@/components/sort-select';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { getFilters, getLaptops, type ApiFilter, type LaptopsResponse, type LaptopsQuery } from '@/lib/api';
import { parseSearchParams, buildSearchParams } from '@/lib/query';

export function LaptopsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [filters, setFilters] = useState<ApiFilter[]>([]);
  const [laptopsData, setLaptopsData] = useState<LaptopsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Parse active filters from URL
  const activeFilters = parseSearchParams(searchParams);

  // Load filters on mount
  useEffect(() => {
    getFilters()
      .then(setFilters)
      .catch((err) => {
        console.error('[v0] Filter loading error:', err);
        setError('Failed to load filters');
      });
  }, []);

  // Load laptops when filters change
  useEffect(() => {
    setLoading(true);
    setError(null);
    
    const query = { ...activeFilters, q: debouncedSearch || activeFilters.q };
    
    getLaptops(query)
      .then(setLaptopsData)
      .catch((err) => {
        console.error('[v0] Laptops loading error:', err);
        if (err.message.includes('429')) {
          setError('Too many requests. Please wait a moment and try again.');
        } else {
          setError('Failed to load laptops. Please try again.');
        }
      })
      .finally(() => setLoading(false));
  }, [searchParams, debouncedSearch]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== activeFilters.q) {
        setDebouncedSearch(searchInput);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput, activeFilters.q]);

  // Initialize search input from URL
  useEffect(() => {
    setSearchInput(activeFilters.q || '');
  }, []);

  const updateFilters = useCallback((updates: Partial<LaptopsQuery>) => {
    const newQuery = { ...activeFilters, ...updates, page: 1 };
    const params = buildSearchParams(newQuery);
    router.push(`/laptops?${params.toString()}`);
  }, [activeFilters, router]);

  const handleFilterChange = useCallback((updates: Partial<LaptopsQuery>) => {
    updateFilters(updates);
  }, [updateFilters]);

  const handleRemoveFilter = useCallback((key: keyof LaptopsQuery, value?: string) => {
    const newFilters = { ...activeFilters };
    
    if (value && Array.isArray(newFilters[key])) {
      const arr = newFilters[key] as string[];
      newFilters[key] = arr.filter(v => v !== value) as any;
      if ((newFilters[key] as string[]).length === 0) {
        delete newFilters[key];
      }
    } else if (key.endsWith('_min') || key.endsWith('_max')) {
      delete newFilters[key];
      const oppositeKey = key.endsWith('_min') 
        ? key.replace('_min', '_max') as keyof LaptopsQuery
        : key.replace('_max', '_min') as keyof LaptopsQuery;
      delete newFilters[oppositeKey];
    } else {
      delete newFilters[key];
    }
    
    newFilters.page = 1;
    const params = buildSearchParams(newFilters);
    router.push(`/laptops?${params.toString()}`);
  }, [activeFilters, router]);

  const handleClearAll = useCallback(() => {
    router.push('/laptops');
    setSearchInput('');
    setDebouncedSearch('');
  }, [router]);

  const handleSortChange = useCallback((sort: LaptopsQuery['sort']) => {
    updateFilters({ sort });
  }, [updateFilters]);

  const handlePageChange = useCallback((page: number) => {
    const newQuery = { ...activeFilters, page };
    const params = buildSearchParams(newQuery);
    router.push(`/laptops?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeFilters, router]);

  const handleSearchSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    updateFilters({ q: searchInput || undefined });
  }, [searchInput, updateFilters]);

  const activeFilterCount = Object.keys(activeFilters).filter(key => {
    const val = activeFilters[key as keyof LaptopsQuery];
    return val != null && (Array.isArray(val) ? val.length > 0 : key !== 'page' && key !== 'pageSize' && key !== 'sort');
  }).length;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      {/* Page Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl md:text-4xl font-bold text-balance">All Laptops</h1>
          <p className="text-muted-foreground mt-2 text-pretty">
            Browse thousands of laptops. Filter by specs, compare prices, and buy on Amazon.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters */}
          <div className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              activeFilters={activeFilters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearAll}
            />
          </div>

          {/* Main Content Area */}
          <main className="flex-1 min-w-0">
            {/* Search & Controls */}
            <div className="space-y-4 mb-6">
              {/* Search Bar */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by brand, model, CPU, GPU..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      updateFilters({ q: undefined });
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 hover:bg-muted rounded p-1"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </form>

              {/* Filters & Sort Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="lg:hidden">
                    <FilterDrawer
                      filters={filters}
                      activeFilters={activeFilters}
                      onFilterChange={handleFilterChange}
                      onClearAll={handleClearAll}
                      activeFilterCount={activeFilterCount}
                    />
                  </div>
                  {laptopsData && (
                    <p className="text-sm text-muted-foreground">
                      Showing {((laptopsData.pagination.page - 1) * laptopsData.pagination.pageSize) + 1}–
                      {Math.min(laptopsData.pagination.page * laptopsData.pagination.pageSize, laptopsData.pagination.total)} of{' '}
                      {laptopsData.pagination.total} results
                    </p>
                  )}
                </div>
                <SortSelect value={activeFilters.sort} onChange={handleSortChange} />
              </div>

              {/* Active Filter Chips */}
              {activeFilterCount > 0 && (
                <ActiveFilterChips
                  activeFilters={activeFilters}
                  onRemoveFilter={handleRemoveFilter}
                  onClearAll={handleClearAll}
                />
              )}
            </div>

            {/* Error State */}
            {error && (
              <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-96 bg-muted animate-pulse rounded-lg" />
                ))}
              </div>
            )}

            {/* Laptop Grid */}
            {!loading && laptopsData && laptopsData.items.length > 0 && (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {laptopsData.items.map((laptop) => (
                    <LaptopCard key={laptop.id} laptop={laptop} />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={laptopsData.pagination.page}
                  totalPages={laptopsData.pagination.totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}

            {/* No Results */}
            {!loading && laptopsData && laptopsData.items.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl font-semibold mb-2">No laptops found</p>
                <p className="text-muted-foreground mb-6">Try adjusting your filters or search query</p>
                <Button onClick={handleClearAll}>Clear All Filters</Button>
              </div>
            )}
          </main>
        </div>
      </div>

      <AppFooter />
    </div>
  );
}
