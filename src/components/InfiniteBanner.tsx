import {
  Waves,
  Shirt,
  Sparkles,
  Flame,
  Blinds,
  BedDouble,
  Car,
  Truck,
  ShieldCheck,
  Award,
  CheckCircle2,
} from 'lucide-react';

interface InfiniteBannerProps {
  items: readonly string[];
  variant?: 'navy' | 'royal';
  direction?: 'left' | 'right';
}

function getItemIcon(label: string) {
  const upper = label.toUpperCase();
  if (upper.includes('WASHING') && !upper.includes('CURTAIN') && !upper.includes('BED')) {
    return <Waves className="h-4 w-4 text-blue-300 shrink-0" />;
  }
  if (upper.includes('DRY CLEANING')) {
    return <Shirt className="h-4 w-4 text-blue-300 shrink-0" />;
  }
  if (upper.includes('SAREE') || upper.includes('POLISHING')) {
    return <Sparkles className="h-4 w-4 text-blue-300 shrink-0" />;
  }
  if (upper.includes('IRONING')) {
    return <Flame className="h-4 w-4 text-blue-300 shrink-0" />;
  }
  if (upper.includes('CURTAIN')) {
    return <Blinds className="h-4 w-4 text-blue-300 shrink-0" />;
  }
  if (upper.includes('BEDSHEETS')) {
    return <BedDouble className="h-4 w-4 text-blue-300 shrink-0" />;
  }
  if (upper.includes('CAR COVERS')) {
    return <Car className="h-4 w-4 text-blue-300 shrink-0" />;
  }
  if (upper.includes('DELIVERY')) {
    return <Truck className="h-4 w-4 text-sky-200 shrink-0" />;
  }
  if (upper.includes('GARMENT CARE')) {
    return <ShieldCheck className="h-4 w-4 text-sky-200 shrink-0" />;
  }
  if (upper.includes('TRUST')) {
    return <CheckCircle2 className="h-4 w-4 text-sky-200 shrink-0" />;
  }
  return <Award className="h-4 w-4 text-sky-200 shrink-0" />;
}

export default function InfiniteBanner({
  items,
  variant = 'navy',
  direction = 'left',
}: InfiniteBannerProps) {
  const bgClass =
    variant === 'navy'
      ? 'bg-[#0A1931] border-y border-white/10'
      : 'bg-gradient-to-r from-[#1E40AF] via-[#1D4ED8] to-[#1E40AF] border-y border-blue-400/20';

  const trackClass = direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';

  const renderGroup = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <div key={`${keyPrefix}-${index}`} className="flex items-center">
          <div className="flex items-center gap-2.5 px-6 sm:px-8">
            {getItemIcon(item)}
            <span className="font-display text-xs font-bold tracking-[0.16em] text-white whitespace-nowrap sm:text-sm">
              {item}
            </span>
          </div>
          <span aria-hidden="true" className="text-blue-300/45 select-none">
            |
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className={`w-full overflow-hidden py-4 ${bgClass}`} role="region" aria-label="Service Highlights">
      <div className={`flex w-max ${trackClass}`}>
        {renderGroup('track-a')}
        {renderGroup('track-b')}
      </div>
    </div>
  );
}
