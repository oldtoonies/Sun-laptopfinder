import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { displayTitle, formatPrice, getEssentialSpecs } from '@/lib/utils';
import type { LaptopListItem } from '@/lib/api';

export function LaptopCard({ laptop }: { laptop: LaptopListItem }) {
  const title = displayTitle(laptop.title, laptop.brand);
  const specs = getEssentialSpecs(laptop);

  return (
    <Card className="border-border hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="relative w-full aspect-video bg-muted overflow-hidden rounded-t-lg">
          <Image
            src={laptop.primaryImageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4 space-y-3 flex flex-col min-w-0">
        <div className="flex items-start justify-between gap-2 min-w-0">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base leading-snug text-balance line-clamp-2" title={title}>
              {title}
            </h3>
            <Badge variant="secondary" className="text-xs mt-1">
              {laptop.category}
            </Badge>
          </div>
          {laptop.price != null && (
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-lg text-primary tabular-nums" data-currency={laptop.currency || 'GBP'}>
                {formatPrice(laptop.price, laptop.currency)}
              </p>
            </div>
          )}
        </div>

        <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-muted-foreground flex-1">
          {specs.map(({ label, value }) => (
            <div key={label} className="flex gap-1.5 min-w-0">
              <dt className="flex-shrink-0 text-muted-foreground/80">{label}:</dt>
              <dd className="truncate font-medium text-foreground/90" title={value}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full" variant="outline" size="sm">
          <Link href={`/laptops/${laptop.slug}`}>
            View Details
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
