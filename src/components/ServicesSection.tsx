import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Waves,
  Shirt,
  Sparkles,
  Flame,
  Blinds,
  BedDouble,
  Car,
  Award,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/laundryData';
import ServiceCardVisual from './ServiceCardVisual';

interface ServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

type FilterKey = 'all' | 'garment' | 'household';

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const cls = 'h-4 w-4 text-blue-700';
  switch (iconKey) {
    case 'washing':
      return <Waves className={cls} />;
    case 'dry-cleaning':
      return <Shirt className={cls} />;
    case 'saree':
      return <Award className={cls} />;
    case 'polishing':
      return <Sparkles className={cls} />;
    case 'ironing':
      return <Flame className={cls} />;
    case 'curtains':
      return <Blinds className={cls} />;
    case 'bedsheets':
      return <BedDouble className={cls} />;
    case 'car-covers':
      return <Car className={cls} />;
  }
}

export default function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filteredServices =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <section id="services" className="bg-[#F4F8FF] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase">
              Our Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A1931] text-balance sm:text-4xl">
              Complete Laundry &amp; Specialised Garment Care.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Eight dedicated services crafted for everyday apparel, delicate Indian weaves, and
              household fabrics.
            </p>
          </div>

          {/* Segmented Filter Tabs */}
          <div
            role="group"
            aria-label="Filter services by category"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
          >
            {(
              [
                { key: 'all', label: 'All Services (8)' },
                { key: 'garment', label: 'Garment Care' },
                { key: 'household', label: 'Household & Utility' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 sm:text-sm ${
                    active
                      ? 'bg-[#0A1931] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0A1931]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Card Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredServices.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-950/5"
            >
              <ServiceCardVisual service={service} />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                      {service.number}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F4F8FF] border border-blue-100">
                      <ServiceIcon iconKey={service.iconKey} />
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[#0A1931]">
                    {service.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">{service.careNote}</p>
                  <button
                    type="button"
                    onClick={() => onBookService(service.name)}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-[#0A1931] cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                  >
                    <span>Book {service.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
