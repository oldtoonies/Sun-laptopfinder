import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Cpu, HardDrive, Monitor, MemoryStick } from 'lucide-react';
import type { LaptopListItem } from '@/lib/api';

export function LaptopCard({ laptop }: { laptop: LaptopListItem }) {
  return (
    <Card className="border-border hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="relative w-full aspect-video bg-muted overflow-hidden rounded-t-lg">
          <Image
            src={laptop.primaryImageUrl}
            alt={`${laptop.brand} ${laptop.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base leading-tight mb-1 text-balance">
              {laptop.brand} {laptop.title}
            </h3>
            <Badge variant="secondary" className="text-xs">
              {laptop.category}
            </Badge>
          </div>
          {laptop.price && (
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-lg text-primary">
                £{laptop.price.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          {laptop.ramGb && (
            <div className="flex items-center gap-1.5">
              <MemoryStick className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="truncate">{laptop.ramGb}GB RAM</span>
            </div>
          )}
          {laptop.storageGb && (
            <div className="flex items-center gap-1.5">
              <HardDrive className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="truncate">{laptop.storageGb}GB</span>
            </div>
          )}
          {laptop.screenSizeIn && (
            <div className="flex items-center gap-1.5">
              <Monitor className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="truncate">{laptop.screenSizeIn}"</span>
            </div>
          )}
          {laptop.cpuModel && (
            <div className="flex items-center gap-1.5 col-span-2">
              <Cpu className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="truncate">{laptop.cpuModel}</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full" variant="outline">
          <Link href={`/laptops/${laptop.slug}`}>
            View Details
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
