import { motion } from 'motion/react';
import { Truck, Layers, Clock, ShieldCheck, Home, MapPin } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/laundryData';

function FeatureIcon({ iconKey }: { iconKey: (typeof WHY_CHOOSE_ITEMS)[number]['iconKey'] }) {
  const cls = 'h-5 w-5 text-blue-700';
  switch (iconKey) {
    case 'truck':
      return <Truck className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'clock':
      return <Clock className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'home':
      return <Home className={cls} />;
    case 'mappin':
      return <MapPin className={cls} />;
  }
}

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase">
            Why Choose Us
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A1931] text-balance sm:text-4xl">
            Why Choose SL Laundry Hub?
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Thoughtful laundry service built around garment longevity, local reliability, and
            everyday convenience in Uppal.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F8FF]/55 p-6 transition-colors duration-200 hover:border-blue-300 hover:bg-white sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200/80 bg-white shadow-2xs">
                    <FeatureIcon iconKey={item.iconKey} />
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#0A1931]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
