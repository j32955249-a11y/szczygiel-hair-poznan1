import { Sparkles } from 'lucide-react';
import { marqueeItems } from '@/data/salon';

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="overflow-hidden bg-espresso py-4">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-cream/90"
          >
            {item}
            <Sparkles className="h-3.5 w-3.5 text-olive-light" />
          </span>
        ))}
      </div>
    </div>
  );
}
