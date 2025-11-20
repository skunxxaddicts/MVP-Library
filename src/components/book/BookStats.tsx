import { cn } from '@/lib/utils';

interface StatItemProps {
  value: number | string;
  label: string;
}

function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="flex flex-col items-start">
      <div className="text-2xl md:text-display-xs font-bold text-neutral-950">{value}</div>
      <div className="text-xs md:text-sm text-neutral-600 font-medium">{label}</div>
    </div>
  );
}

interface BookStatsProps {
  pageCount?: number;
  ratingCount?: number;
  reviewCount: number;
  className?: string;
}

export function BookStats({
  pageCount,
  ratingCount,
  reviewCount,
  className,
}: BookStatsProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-3 divide-x divide-neutral-200',
        className
      )}
    >
      {pageCount && (
        <div className="pr-4 md:pr-6">
          <StatItem value={pageCount} label="Page" />
        </div>
      )}
      {ratingCount && (
        <div className="px-4 md:px-6">
          <StatItem value={ratingCount} label="Rating" />
        </div>
      )}
      <div className="pl-4 md:pl-6">
        <StatItem value={reviewCount} label="Reviews" />
      </div>
    </div>
  );
}
