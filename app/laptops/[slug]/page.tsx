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
import { 
  Cpu, 
  HardDrive, 
  Monitor, 
  MemoryStick, 
  Battery, 
  Weight, 
  ExternalLink,
  ChevronRight,
  Home
} from 'lucide-react';
import { getLaptop } from '@/lib/api';
import type { LaptopDetail } from '@/lib/api';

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

  const specs = [
    { icon: Cpu, label: 'Processor', value: laptop.cpuModel },
    { icon: Cpu, label: 'Graphics', value: laptop.gpuModel },
    { icon: MemoryStick, label: 'RAM', value: laptop.ramGb ? `${laptop.ramGb}GB` : null },
    { icon: HardDrive, label: 'Storage', value: laptop.storageGb ? `${laptop.storageGb}GB` : null },
    { icon: Monitor, label: 'Screen Size', value: laptop.screenSizeIn ? `${laptop.screenSizeIn}"` : null },
    { icon: Battery, label: 'Battery Life', value: laptop.batteryHours ? `${laptop.batteryHours} hours` : null },
    { icon: Weight, label: 'Weight', value: laptop.weightKg ? `${laptop.weightKg}kg` : null },
    { icon: Cpu, label: 'Operating System', value: laptop.os },
  ];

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
        url: laptop.affiliateUrl || `https://laptopfinderai.com/laptops/${slug}`,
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
                {laptop.brand} {laptop.title}
              </li>
            </ol>
          </div>
        </nav>

        <main className="flex-1 container mx-auto px-4 py-8">
          {/* Above the Fold */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Image */}
            <div className="space-y-4">
              <div className="relative w-full aspect-video bg-muted rounded-lg overflow-hidden">
                <Image
                  src={laptop.primaryImageUrl}
                  alt={`${laptop.brand} ${laptop.title}`}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {laptop.additionalImages.length > 0 && (
                <div className="grid grid-cols-4 gap-2">
                  {laptop.additionalImages.slice(0, 4).map((img, idx) => (
                    <div key={idx} className="relative aspect-video bg-muted rounded overflow-hidden">
                      <Image
                        src={img}
                        alt={`${laptop.brand} ${laptop.title} - Image ${idx + 2}`}
                        fill
                        className="object-cover"
                        sizes="25vw"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <Badge variant="secondary" className="mb-3">
                  {laptop.category}
                </Badge>
                <h1 className="text-3xl md:text-4xl font-bold mb-2 text-balance">
                  {laptop.brand} {laptop.title}
                </h1>
                <p className="text-lg text-muted-foreground">{laptop.model}</p>
              </div>

              {laptop.price && (
                <div className="bg-muted/50 rounded-lg p-4 border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Price</p>
                  <p className="text-3xl font-bold text-primary">
                    £{laptop.price.toLocaleString()}
                  </p>
                </div>
              )}

              {laptop.affiliateUrl && (
                <Button 
                  asChild 
                  size="lg" 
                  className="w-full bg-[#FF9900] hover:bg-[#FF9900]/90 text-white shadow-lg"
                >
                  <a 
                    href={laptop.affiliateUrl} 
                    target="_blank" 
                    rel="nofollow sponsored noopener noreferrer"
                  >
                    <ExternalLink className="h-5 w-5 mr-2" />
                    Buy on Amazon
                  </a>
                </Button>
              )}

              {laptop.description && (
                <div>
                  <h2 className="text-lg font-semibold mb-2">About</h2>
                  <p className="text-muted-foreground leading-relaxed">{laptop.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* Specifications */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Technical Specifications</h2>
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {specs.map((spec, idx) => {
                    if (!spec.value) return null;
                    const Icon = spec.icon;
                    return (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-5 w-5 text-accent" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-muted-foreground mb-0.5">{spec.label}</p>
                          <p className="font-medium text-balance">{spec.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Ports & Features */}
          {(laptop.ports.length > 0 || laptop.features.length > 0) && (
            <section className="mb-12">
              <div className="grid md:grid-cols-2 gap-6">
                {laptop.ports.length > 0 && (
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Available Ports</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {laptop.ports.map((port, idx) => (
                          <Badge key={idx} variant="outline">
                            {port}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {laptop.features.length > 0 && (
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Key Features</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {laptop.features.map((feature, idx) => (
                          <Badge key={idx} variant="outline">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </section>
          )}

          {/* Related Laptops */}
          {laptop.relatedLaptops.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Related Laptops</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {laptop.relatedLaptops.map((related) => (
                  <LaptopCard key={related.id} laptop={related} />
                ))}
              </div>
            </section>
          )}

          {/* Ad Placeholder */}
          <section className="border border-dashed border-border rounded-lg p-8 text-center text-muted-foreground">
            <p className="text-sm">Advertisement</p>
          </section>
        </main>

        <AppFooter />
      </div>
    </>
  );
}
