import { motion } from 'motion/react';
import { Check, ArrowUpRight } from 'lucide-react';

const CARE_PILLARS = [
  {
    code: '01',
    title: 'Everyday Apparel & Workwear',
    detail: 'Dedicated temperature control and fabric-safe detergents that protect colour and shape.',
  },
  {
    code: '02',
    title: 'Silk Sarees & Delicate Couture',
    detail: 'Specialised saree rolling, polishing, and gentle solvent dry cleaning for heirloom weaves.',
  },
  {
    code: '03',
    title: 'Crisp Steam Finishing',
    detail: 'Controlled steam pressing for collar sharpness, trouser creases, and breathable comfort.',
  },
  {
    code: '04',
    title: 'Large Household Textiles',
    detail: 'High-capacity hygiene washing for curtains, bedsheets, and outdoor protective car covers.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase">
              About SL Laundry Hub
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0A1931] text-balance sm:text-4xl">
              More Than Laundry. It&apos;s Garment Care.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              SL Laundry Hub makes everyday laundry easier and more convenient. We provide a range
              of laundry and garment-care services to help keep your clothes and household fabrics
              fresh, clean, and well maintained.
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {CARE_PILLARS.map((pillar) => (
                <div key={pillar.code} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-blue-700 tabular-nums">
                    {pillar.code}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0A1931]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{pillar.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Architectural Textile Care Visual Card (Custom SVG/CSS without repeating stock photos) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col lg:col-span-6"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#F4F8FF] via-white to-[#E8F1FF] p-8 shadow-sm sm:p-10">
              {/* Architectural Header */}
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                    Garment Care Standard
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[#0A1931]">
                    Eight Specialised Treatments
                  </p>
                </div>
                <a
                  href="#services"
                  aria-label="Jump to Services"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0A1931] transition-colors hover:border-blue-700 hover:text-blue-700"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Layered Fabric Spectrum Graphic */}
              <div className="my-8 flex flex-col gap-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A1931] text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0A1931]">
                        Daily Cotton &amp; Linen Care
                      </p>
                      <p className="text-xs text-slate-500">Washing · Steam Ironing</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-6 w-6 rounded-md bg-slate-100 border border-slate-200" />
                    <span className="h-6 w-6 rounded-md bg-blue-100 border border-blue-200" />
                    <span className="h-6 w-6 rounded-md bg-[#0A1931]" />
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0A1931]">
                        Silks, Suits &amp; Heritage Drapes
                      </p>
                      <p className="text-xs text-slate-500">
                        Dry Cleaning · Saree Rolling · Polishing
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-6 w-6 rounded-md bg-blue-800" />
                    <span className="h-6 w-6 rounded-md bg-amber-200 border border-amber-300" />
                    <span className="h-6 w-6 rounded-md bg-slate-200" />
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-700 text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0A1931]">
                        Home &amp; Utility Fabrics
                      </p>
                      <p className="text-xs text-slate-500">
                        Curtains · Bedsheets · Car Covers
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-6 w-6 rounded-md bg-sky-100 border border-sky-200" />
                    <span className="h-6 w-6 rounded-md bg-slate-300" />
                    <span className="h-6 w-6 rounded-md bg-slate-700" />
                  </div>
                </div>
              </div>

              {/* Footer Commitment Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5 text-sm">
                <span className="font-medium text-slate-700">
                  Complimentary Uppal Pickup &amp; Home Delivery
                </span>
                <span className="font-display font-bold text-blue-700">
                  Laundry Done Right, On Time.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
