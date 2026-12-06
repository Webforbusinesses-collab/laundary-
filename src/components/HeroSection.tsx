import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, HERO_HIGHLIGHTS } from '../data/laundryData';

interface HeroSectionProps {
  onBookPickup: (serviceName?: string) => void;
}

export default function HeroSection({ onBookPickup }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4F8FF] to-white pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      {/* Subtle architectural background grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(30,64,175,0.06),_transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-blue-800 sm:text-sm">
              <span>{BUSINESS_INFO.shortName}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-slate-600">{BUSINESS_INFO.tagline}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-slate-600">Uppal, Hyderabad</span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#0A1931] text-balance">
              Your Clothes Deserve Premium Care.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              From everyday washing to specialised garment care, experience effortless laundry
              services with SL Laundry Hub.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookPickup()}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/15 transition-all duration-150 hover:bg-blue-800 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:text-base"
              >
                <span>Book a Free Pickup</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0A1931] transition-all duration-150 hover:border-blue-700 hover:bg-[#F4F8FF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:text-base"
              >
                Explore Our Services
              </a>
            </div>
          </motion.div>

          {/* Right Media Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-6"
          >
            <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-xl shadow-slate-900/10 sm:min-h-[380px] lg:min-h-[430px]">
              {!imageError ? (
                <img
                  src={BUSINESS_INFO.heroImageUrl}
                  alt="Modern SL Laundry Hub studio featuring front-loading washing machines, crisp white folded towels, pressed garments, and woven laundry baskets"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A1931] via-[#11264A] to-blue-800 p-8 text-center text-white">
                  <Sparkles className="h-10 w-10 text-blue-200" />
                  <p className="mt-4 font-display text-xl font-bold">SL Laundry Hub Studio</p>
                  <p className="mt-1 text-sm text-blue-100">
                    Modern front-loading care & crisp garment finishing
                  </p>
                </div>
              )}

              {/* Subtle bottom architectural caption gradient */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1931]/75 via-[#0A1931]/25 to-transparent px-6 py-5">
                <p className="text-xs font-medium tracking-wide text-blue-100">
                  Plot #800, HMDA Layout · Bhagayath Layout, Uppal
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Highlight Row (No floating overlay cards) */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white sm:grid-cols-2 sm:divide-y-0 lg:mt-12 lg:grid-cols-4 lg:divide-x">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.number}
              className={`flex flex-col justify-center px-6 py-5 ${
                idx < 2 ? 'sm:border-b sm:border-slate-200 lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'sm:border-r sm:border-slate-200 lg:border-r-0' : ''}`}
            >
              <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                {item.number}
              </span>
              <h2 className="mt-1.5 font-display text-base font-bold text-[#0A1931]">
                {item.title}
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
