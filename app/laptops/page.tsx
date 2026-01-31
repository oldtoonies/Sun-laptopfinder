import { Suspense } from 'react';
import { Metadata } from 'next';
import { LaptopsContent } from './laptops-content';

export const metadata: Metadata = {
  title: 'All Laptops (Updated Daily) | LaptopFinder AI',
  description: 'Browse and filter thousands of laptops. Find the perfect laptop for students, gaming, business, and more. Compare specs, prices, and buy on Amazon with our expert recommendations.',
  openGraph: {
    title: 'All Laptops (Updated Daily) | LaptopFinder AI',
    description: 'Browse and filter thousands of laptops. Find the perfect laptop for students, gaming, business, and more.',
    type: 'website',
  },
  alternates: {
    canonical: '/laptops',
  },
};

export default function LaptopsPage() {
  return (
    <Suspense fallback={<LaptopsLoadingSkeleton />}>
      <LaptopsContent />
    </Suspense>
  );
}

function LaptopsLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="h-8 w-48 bg-muted animate-pulse rounded" />
        </div>
      </div>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          </aside>
          <main className="flex-1">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
