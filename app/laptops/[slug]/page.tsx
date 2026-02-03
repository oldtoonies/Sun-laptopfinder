import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { AppHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LaptopCard } from '@/components/laptop-card';
import { ExternalLink, ChevronRight, Home } from 'lucide-react';
import { getLaptop } from '@/lib/api';
import type { LaptopDetail } from '@/lib/api';
import { formatPrice, displayTitle } from '@/lib/utils';
import { siteConfig } from '@/lib/config';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  
  try {
    const laptop = await getLaptop(slug);
    
    const title = laptop.seo.metaTitle || `${laptop.brand} ${laptop.title} - Specs, Price & Where to Buy | LaptopFinder AI`;
    const description = laptop.seo.metaDescription || `${laptop.brand} ${laptop.title} - Complete specs, pricing, and where to buy. ${laptop.description || ''}`.slice(0, 160);
    const canonical = laptop.seo.canonicalUrl || `/laptops/${slug}`;

    return {
      title,
      description,
      alternates: {
        canonical,
      },
      openGraph: {
        title,
        description,
        type: 'website',
        images: laptop.primaryImageUrl ? [laptop.primaryImageUrl] : [],
      },
    };
  } catch (error) {
    return {
      title: 'Laptop Not Found | LaptopFinder AI',
      description: 'The laptop you are looking for could not be found.',
    };
  }
}

export default async function LaptopDetailPage({ params }: PageProps) {
  const { slug } = await params;
  
  let laptop: LaptopDetail;
  try {
    laptop = await getLaptop(slug);
  } catch (error) {
    notFound();
  }

  const pageTitle = displayTitle(laptop.title, laptop.brand);

  type SpecRow = { label: string; value: string };
  const perf: SpecRow[] = [
    laptop.cpuModel && { label: 'Processor', value: laptop.cpuModel },
    laptop.gpuModel && { label: 'Graphics', value: laptop.gpuModel },
  ].filter(Boolean) as SpecRow[];
  const display: SpecRow[] = [
    laptop.screenSizeIn != null && { label: 'Screen size', value: `${laptop.screenSizeIn}"` },
    laptop.screenResolution && { label: 'Resolution', value: laptop.screenResolution },
    laptop.refreshRateHz != null && { label: 'Refresh rate', value: `${laptop.refreshRateHz} Hz` },
  ].filter(Boolean) as SpecRow[];
  const storageValue = [laptop.storageGb != null ? `${laptop.storageGb} GB` : null, laptop.storageType].filter(Boolean).join(' ') || '';
  const memory: SpecRow[] = [
    laptop.ramGb != null && { label: 'RAM', value: `${laptop.ramGb} GB` },
    storageValue && { label: 'Storage', value: storageValue },
  ].filter((r): r is SpecRow => Boolean(r && (r as SpecRow).value));
  const batteryBuild: SpecRow[] = [
    laptop.batteryHours != null && { label: 'Battery', value: `${laptop.batteryHours} h` },
    laptop.weightKg != null && { label: 'Weight', value: `${laptop.weightKg} kg` },
  ].filter(Boolean) as SpecRow[];
  const software: SpecRow[] = [
    laptop.os && { label: 'OS', value: laptop.os },
  ].filter(Boolean) as SpecRow[];

  // Generate JSON-LD structured data
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${laptop.brand} ${laptop.title}`,
    brand: {
      '@type': 'Brand',
      name: laptop.brand,
    },
    description: laptop.description || `${laptop.brand} ${laptop.title}`,
    image: laptop.primaryImageUrl,
    category: laptop.category,
    ...(laptop.price && {
      offers: {
        '@type': 'Offer',
        price: laptop.price,
        priceCurrency: laptop.currency || 'GBP',
        availability: 'https://schema.org/InStock',
        url: laptop.affiliateUrl || `${siteConfig.url}/laptops/${slug}`,
      },
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-background flex flex-col">
        <AppHeader />

        {/* Breadcrumbs */}
        <nav className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-3">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
              <li>
                <Link href="/" className="hover:text-accent flex items-center gap-1">
                  <Home className="h-3.5 w-3.5" />
                  Home
                </Link>
              </li>
              <ChevronRight className="h-4 w-4" />
              <li>
                <Link href="/laptops" className="hover:text-accent">
                  Laptops
                </Link>
              </li>
              <ChevronRight className="h-4 w-4" />
              <li>
                <Link href={`/laptops?category=${laptop.category}`} className="hover:text-accent">
                  {laptop.category}
                </Link>
              </li>
              <ChevronRight className="h-4 w-4" />
              <li className="text-foreground font-medium truncate">
                {pageTitle}
              </li>
            </ol>
          </div>
        </nav>

        <main className="flex-1 container mx-auto px-4 py-6 max-w-6xl">
          {/* Hero: constrained width, two-column desktop, stack mobile */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
            {/* Image column — not oversized */}
            <div className="space-y-3 order-1">
              <div className="relative w-full max-w-md mx-auto lg:max-w-none aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                <Image
                  src={laptop.primaryImageUrl}
                  alt={pageTitle}
                  fill
                  className="object-contain"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {laptop.additionalImages.length > 0 && (
                <div className="grid grid-cols-4 gap-2">
                  {laptop.additionalImages.slice(0, 4).map((img, idx) => (
                    <div key={idx} className="relative aspect-square bg-muted rounded overflow-hidden">
                      <Image
                        src={img}
                        alt={`${pageTitle} - ${idx + 2}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 25vw, 120px"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Details column: title, price, CTA, key highlights */}
            <div className="space-y-4 order-2">
              <div>
                <Badge variant="secondary" className="mb-2">
                  {laptop.category}
                </Badge>
                <h1 className="text-2xl md:text-3xl font-bold text-balance leading-tight">
                  {pageTitle}
                </h1>
                {laptop.brand && (
                  <p className="text-sm text-muted-foreground mt-1" aria-label="Brand">
                    {laptop.brand}
                  </p>
                )}
              </div>

              {laptop.price != null && (
                <div className="bg-muted/50 rounded-lg p-3 border border-border">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">Price</p>
                  <p className="text-2xl font-bold text-primary" data-currency={laptop.currency || 'GBP'}>
                    {formatPrice(laptop.price, laptop.currency)}
                  </p>
                </div>
              )}

              {laptop.affiliateUrl && (
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-[#FF9900] hover:bg-[#FF9900]/90 text-white"
                >
                  <a
                    href={laptop.affiliateUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" aria-hidden />
                    Buy on Amazon
                  </a>
                </Button>
              )}

              {laptop.description && (
                <div className="pt-2">
                  <h2 className="text-sm font-semibold mb-1">About</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-4">{laptop.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* Specifications: clearly labelled sections, definition-list style */}
          <section className="mb-8" aria-labelledby="specs-heading">
            <h2 id="specs-heading" className="text-xl font-bold mb-4">Technical Specifications</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {perf.length > 0 && (
                <Card className="border-border sm:col-span-2 lg:col-span-1">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-base">Performance</CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-4 pt-0">
                    <dl className="space-y-2">
                      {perf.map((row) => (
                        <div key={row.label} className="flex justify-between gap-2 text-sm">
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd className="font-medium text-right min-w-0 truncate" title={row.value}>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </CardContent>
                </Card>
              )}
              {display.length > 0 && (
                <Card className="border-border">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-base">Display</CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-4 pt-0">
                    <dl className="space-y-2">
                      {display.map((row) => (
                        <div key={row.label} className="flex justify-between gap-2 text-sm">
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd className="font-medium text-right min-w-0 truncate" title={row.value}>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </CardContent>
                </Card>
              )}
              {memory.length > 0 && (
                <Card className="border-border">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-base">Memory & Storage</CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-4 pt-0">
                    <dl className="space-y-2">
                      {memory.map((row) => (
                        <div key={row.label} className="flex justify-between gap-2 text-sm">
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd className="font-medium text-right min-w-0 truncate" title={row.value}>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </CardContent>
                </Card>
              )}
              {batteryBuild.length > 0 && (
                <Card className="border-border">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-base">Battery & Build</CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-4 pt-0">
                    <dl className="space-y-2">
                      {batteryBuild.map((row) => (
                        <div key={row.label} className="flex justify-between gap-2 text-sm">
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd className="font-medium text-right min-w-0 truncate" title={row.value}>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </CardContent>
                </Card>
              )}
              {software.length > 0 && (
                <Card className="border-border">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-base">Software</CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-4 pt-0">
                    <dl className="space-y-2">
                      {software.map((row) => (
                        <div key={row.label} className="flex justify-between gap-2 text-sm">
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd className="font-medium text-right min-w-0 truncate" title={row.value}>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </CardContent>
                </Card>
              )}
              {(laptop.ports.length > 0 || laptop.features.length > 0) && (
                <Card className="border-border sm:col-span-2">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-base">Ports & Features</CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-4 pt-0">
                    <div className="flex flex-wrap gap-2">
                      {laptop.ports.map((port, idx) => (
                        <Badge key={`p-${idx}`} variant="outline">
                          {port}
                        </Badge>
                      ))}
                      {laptop.features.map((feature, idx) => (
                        <Badge key={`f-${idx}`} variant="outline">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </section>

          {/* Related Laptops */}
          {laptop.relatedLaptops.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold mb-4">Related Laptops</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {laptop.relatedLaptops.map((related) => (
                  <LaptopCard key={related.id} laptop={related} />
                ))}
              </div>
            </section>
          )}

          {/* Ad Placeholder */}
          <section className="border border-dashed border-border rounded-lg p-6 text-center text-muted-foreground">
            <p className="text-sm">Advertisement</p>
          </section>
        </main>

        <AppFooter />
      </div>
    </>
  );
}
