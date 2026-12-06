import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Truck, MessageCircle, Tag, Clock } from 'lucide-react';
import {
  BUSINESS_INFO,
  OFFER_CONFIG,
  buildWhatsAppUrl,
  getActiveOfferStatus,
} from '../data/laundryData';

interface DeliveryOfferSectionProps {
  onBookPickup: (serviceName?: string) => void;
}

export default function DeliveryOfferSection({ onBookPickup }: DeliveryOfferSectionProps) {
  const [imageError, setImageError] = useState(false);
  const [offerStatus, setOfferStatus] = useState(() => getActiveOfferStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setOfferStatus(getActiveOfferStatus());
    }, 60000);
    return () => window.clearInterval(interval);
  }, []);

  const whatsappDeliveryUrl = buildWhatsAppUrl(
    'Hello SL Laundry Hub, I would like to book a Free Home Delivery laundry pickup in Uppal.'
  );

  return (
    <section className="bg-[#F4F8FF] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Free Home Delivery Showcase */}
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6"
          >
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase">
              <Truck className="h-4 w-4" />
              <span>Doorstep Convenience</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0A1931] text-balance sm:text-4xl">
              Your Laundry, Delivered Free!
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Enjoy the convenience of free home delivery with SL Laundry Hub. Let us take care of
              your laundry while you focus on what matters most.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappDeliveryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/15 transition-all duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700 sm:text-base"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book Your Pickup</span>
              </a>

              <button
                type="button"
                onClick={() => onBookPickup('Free Home Delivery Pickup')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0A1931] transition-colors hover:border-blue-700 hover:bg-[#F4F8FF] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 sm:text-base"
              >
                Schedule via Form
              </button>
            </div>
          </motion.div>

          {/* Right Delivery Image */}
          <div className="relative min-h-[280px] bg-slate-100 lg:col-span-6 lg:min-h-[400px]">
            {!imageError ? (
              <img
                src={BUSINESS_INFO.deliveryImageUrl}
                alt="SL Laundry Hub delivery specialist carrying freshly cleaned and folded garments at a doorstep"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A1931] to-blue-800 p-8 text-center text-white">
                <Truck className="h-10 w-10 text-blue-200" />
                <p className="mt-3 font-display text-xl font-bold">Free Home Delivery</p>
                <p className="mt-1 text-sm text-blue-100">Uppal, Hyderabad doorstep service</p>
              </div>
            )}
          </div>
        </div>

        {/* Configurable 3-Day Limited-Time Offer Banner (Automatically hides after expiry) */}
        {offerStatus.isActive && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mt-10 overflow-hidden rounded-2xl border border-blue-400/30 bg-gradient-to-r from-[#0A1931] via-[#132C58] to-[#1E40AF] p-7 text-white shadow-xl shadow-blue-950/15 sm:p-9"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider text-sky-200 uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5" />
                    <span>{OFFER_CONFIG.discountLabel}</span>
                  </span>
                  <span aria-hidden="true" className="text-blue-300/60">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-blue-200">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Valid through {offerStatus.validThroughLabel}</span>
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {OFFER_CONFIG.headline}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100 sm:text-base">
                  {OFFER_CONFIG.description}
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end xl:flex-row">
                {/* Live 3-Day Window Countdown */}
                <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-xs">
                  <div className="text-center">
                    <div className="font-mono text-lg font-bold text-white tabular-nums">
                      {String(offerStatus.daysLeft).padStart(2, '0')}d
                    </div>
                    <div className="text-[10px] tracking-wider text-blue-200 uppercase">Days</div>
                  </div>
                  <span className="text-white/30">:</span>
                  <div className="text-center">
                    <div className="font-mono text-lg font-bold text-white tabular-nums">
                      {String(offerStatus.hoursLeft).padStart(2, '0')}h
                    </div>
                    <div className="text-[10px] tracking-wider text-blue-200 uppercase">Hrs</div>
                  </div>
                  <span className="text-white/30">:</span>
                  <div className="text-center">
                    <div className="font-mono text-lg font-bold text-white tabular-nums">
                      {String(offerStatus.minutesLeft).padStart(2, '0')}m
                    </div>
                    <div className="text-[10px] tracking-wider text-blue-200 uppercase">Min</div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    'Hello SL Laundry Hub, I want to claim the 20% OFF limited-time offer for a laundry pickup.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#0A1931] transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                >
                  Claim 20% Off on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
