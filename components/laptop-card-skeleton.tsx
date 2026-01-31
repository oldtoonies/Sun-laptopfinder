import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

export function LaptopCardSkeleton() {
  return (
    <Card className="border-border flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="relative w-full aspect-video bg-muted animate-pulse rounded-t-lg" />
      </CardHeader>
      <CardContent className="flex-1 p-4 space-y-3">
        <div className="space-y-2">
          <div className="h-5 bg-muted animate-pulse rounded w-3/4" />
          <div className="h-5 bg-muted animate-pulse rounded w-20" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-4 bg-muted animate-pulse rounded" />
          <div className="h-4 bg-muted animate-pulse rounded" />
          <div className="h-4 bg-muted animate-pulse rounded" />
          <div className="h-4 bg-muted animate-pulse rounded" />
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <div className="h-10 bg-muted animate-pulse rounded w-full" />
      </CardFooter>
    </Card>
  );
}
