import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCw, Droplets, Sparkles, Check } from 'lucide-react';

interface CycleStage {
  id: string;
  step: string;
  label: string;
  title: string;
  description: string;
  rpm: number;
  spinDurationSec: number;
  waterLevelPct: number;
  bubbleCount: number;
  freshnessPct: number;
  drumBgClass: string;
}

const CYCLE_STAGES: CycleStage[] = [
  {
    id: 'sort',
    step: '01',
    label: 'Sort & Load',
    title: 'Colour & Fabric Inspection',
    description:
      'Garments are carefully separated by fabric weight, colour fastness, and care label before entering the stainless drum.',
    rpm: 20,
    spinDurationSec: 12,
    waterLevelPct: 28,
    bubbleCount: 3,
    freshnessPct: 20,
    drumBgClass: 'from-slate-800 via-slate-900 to-[#0A1931]',
  },
  {
    id: 'wash',
    step: '02',
    label: 'Deep Wash',
    title: 'Active Detergent Circulation',
    description:
      'Precision water temperature and gentle enzymatic detergents lift deep-set daily grime without harsh fibre stress.',
    rpm: 55,
    spinDurationSec: 4.5,
    waterLevelPct: 58,
    bubbleCount: 10,
    freshnessPct: 55,
    drumBgClass: 'from-blue-950 via-[#0A1931] to-blue-900',
  },
  {
    id: 'rinse',
    step: '03',
    label: 'Hydro Rinse',
    title: 'Clear Soft-Water Rinse',
    description:
      'Fresh filtered water flushes away all detergent residue so clothes emerge soft, skin-friendly, and naturally crisp.',
    rpm: 80,
    spinDurationSec: 3.0,
    waterLevelPct: 48,
    bubbleCount: 5,
    freshnessPct: 80,
    drumBgClass: 'from-sky-950 via-blue-950 to-[#0A1931]',
  },
  {
    id: 'spin',
    step: '04',
    label: 'High Spin',
    title: 'Balanced Moisture Extraction',
    description:
      'Smooth high-speed drum extraction removes excess moisture evenly while minimising fabric creasing.',
    rpm: 1200,
    spinDurationSec: 1.35,
    waterLevelPct: 16,
    bubbleCount: 2,
    freshnessPct: 95,
    drumBgClass: 'from-blue-900 via-[#0F274D] to-[#0A1931]',
  },
  {
    id: 'fresh',
    step: '05',
    label: 'Fresh & Folded',
    title: 'Ready for Your Wardrobe',
    description:
      'Garments leave the drum spotless, fragrant, and ready for steam pressing or neat signature folding.',
    rpm: 0,
    spinDurationSec: 0,
    waterLevelPct: 0,
    bubbleCount: 0,
    freshnessPct: 100,
    drumBgClass: 'from-slate-900 via-[#0A1931] to-slate-950',
  },
];

const BUBBLE_POSITIONS = [
  { left: '18%', bottom: '18%', size: 12, delay: '0s' },
  { left: '34%', bottom: '12%', size: 16, delay: '0.7s' },
  { left: '49%', bottom: '22%', size: 10, delay: '1.3s' },
  { left: '64%', bottom: '14%', size: 15, delay: '0.4s' },
  { left: '76%', bottom: '24%', size: 11, delay: '1.8s' },
  { left: '26%', bottom: '32%', size: 13, delay: '2.1s' },
  { left: '56%', bottom: '30%', size: 14, delay: '1.0s' },
  { left: '42%', bottom: '15%', size: 9, delay: '2.5s' },
  { left: '70%', bottom: '36%', size: 12, delay: '1.6s' },
  { left: '22%', bottom: '26%', size: 10, delay: '2.9s' },
];

export default function WashingExperienceSection() {
  const [stageIndex, setStageIndex] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % CYCLE_STAGES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const stage = CYCLE_STAGES[stageIndex];

  return (
    <section className="relative overflow-hidden bg-[#061021] py-20 text-white sm:py-24">
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(37,99,235,0.22),_transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-blue-300 uppercase">
              Interactive Care Cycle
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white text-balance sm:text-4xl lg:text-[2.65rem]">
              From Laundry Day to Fresh Every Day.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-blue-100 transition-colors hover:bg-white/10 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-blue-300" />
                  <span>Pause Cycle</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-blue-300" />
                  <span>Auto Cycle</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main 2-Column 3D Washing Machine Showcase */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: 3D-Style Front-Loading Washing Machine & Folded Textiles */}
          <div className="relative flex flex-col items-center justify-center lg:col-span-6">
            {/* Ambient subtle water mist behind machine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full bg-blue-500/10 blur-3xl"
            />

            <div className="relative flex w-full max-w-[440px] items-end justify-center">
              {/* Left side folded fresh towels stack (3D layered CSS) */}
              <motion.div
                animate={{
                  y: stage.id === 'fresh' ? -4 : 0,
                  opacity: stage.id === 'sort' ? 0.55 : 1,
                }}
                transition={{ duration: 0.5 }}
                className="hidden sm:flex flex-col items-end pr-3 pb-2 shrink-0"
                aria-hidden="true"
              >
                <div className="h-4 w-20 rounded-t-md border border-slate-300/60 bg-gradient-to-r from-white to-slate-200 shadow-md" />
                <div className="h-4.5 w-22 rounded-sm border border-blue-200/70 bg-gradient-to-r from-sky-100 to-blue-200 shadow-md" />
                <div className="h-5 w-24 rounded-b-md border border-slate-300/60 bg-gradient-to-r from-slate-100 to-slate-300 shadow-lg" />
              </motion.div>

              {/* 3D Front-Loading Washing Machine Chassis */}
              <div className="relative w-full max-w-[330px] rounded-[28px] border border-slate-300/35 bg-gradient-to-b from-slate-100 via-slate-200 to-slate-300 p-4 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.65),inset_0_2px_4px_rgba(255,255,255,0.9)]">
                {/* Metallic side bevel depth highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 right-0 w-2 rounded-r-[24px] bg-gradient-to-l from-slate-400/40 to-transparent"
                />

                {/* Top Control Fascia */}
                <div className="flex items-center justify-between rounded-2xl border border-slate-300/80 bg-gradient-to-b from-[#0A1931] to-[#11264A] px-4 py-3 text-white shadow-inner">
                  {/* Detergent Drawer Accent */}
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-14 rounded-md border border-white/15 bg-white/10 px-2 flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-wider text-blue-200">SL</span>
                      <span className="h-1 w-4 rounded-full bg-slate-300/60" />
                    </div>
                  </div>

                  {/* Rotary Program Dial */}
                  <div
                    className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-300/80 bg-gradient-to-tr from-slate-700 to-slate-400 shadow-md"
                    style={{
                      transform: `rotate(${stageIndex * 54}deg)`,
                      transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <span className="absolute top-1 h-2 w-0.5 rounded-full bg-blue-300" />
                  </div>

                  {/* Digital Tabular Display */}
                  <div className="rounded-md border border-blue-400/25 bg-[#040B16] px-2.5 py-1 text-right">
                    <div className="font-mono text-xs font-semibold text-blue-300 tabular-nums">
                      {stage.rpm > 0 ? `${stage.rpm} RPM` : 'DONE'}
                    </div>
                    <div className="font-mono text-[10px] text-slate-400 tabular-nums">
                      {stage.freshnessPct}% CLEAN
                    </div>
                  </div>
                </div>

                {/* Chrome Porthole Door Assembly */}
                <div className="relative mx-auto mt-5 mb-4 flex h-60 w-60 items-center justify-center rounded-full border border-slate-400/60 bg-gradient-to-br from-white via-slate-300 to-slate-500 p-3.5 shadow-[0_14px_28px_rgba(10,25,49,0.28),inset_0_2px_6px_rgba(255,255,255,0.9)] sm:h-64 sm:w-64">
                  {/* Inner Dark Chrome Ring */}
                  <div className="relative h-full w-full overflow-hidden rounded-full border-[6px] border-[#1E293B] bg-[#061021] shadow-[inset_0_12px_28px_rgba(0,0,0,0.85)]">
                    {/* Drum Interior Background */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-b ${stage.drumBgClass} transition-colors duration-700`}
                    />

                    {/* Perforated Stainless Drum Pattern + Rotating Tumbling Clothes */}
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        animation:
                          stage.spinDurationSec > 0
                            ? `drumSpinSlow ${stage.spinDurationSec}s linear infinite`
                            : 'none',
                      }}
                    >
                      {/* Radial Stainless Baffles */}
                      <div className="absolute h-full w-3 bg-gradient-to-r from-transparent via-slate-300/20 to-transparent" />
                      <div className="absolute h-3 w-full bg-gradient-to-b from-transparent via-slate-300/20 to-transparent" />
                      <div className="h-36 w-36 rounded-full border border-dashed border-slate-400/25" />

                      {/* Tumbling Garments inside the Drum */}
                      <div className="relative h-36 w-36">
                        {/* White crisp cotton shirt fold */}
                        <div
                          className={`absolute top-2 left-5 h-14 w-16 rounded-2xl shadow-md transition-colors duration-700 ${
                            stage.id === 'sort'
                              ? 'bg-gradient-to-br from-stone-300 to-stone-400'
                              : 'bg-gradient-to-br from-white to-blue-100'
                          } rotate-12`}
                        />
                        {/* Royal blue garment */}
                        <div
                          className={`absolute bottom-3 left-3 h-14 w-18 rounded-2xl shadow-md transition-colors duration-700 ${
                            stage.id === 'sort'
                              ? 'bg-gradient-to-br from-slate-600 to-slate-700'
                              : 'bg-gradient-to-br from-blue-500 to-blue-700'
                          } -rotate-12`}
                        />
                        {/* Ice blue towel */}
                        <div
                          className={`absolute top-8 right-2 h-16 w-14 rounded-2xl shadow-md transition-colors duration-700 ${
                            stage.id === 'sort'
                              ? 'bg-gradient-to-br from-slate-400 to-slate-500'
                              : 'bg-gradient-to-br from-sky-200 to-blue-300'
                          } rotate-45`}
                        />
                      </div>
                    </div>

                    {/* Realistic Swirling Water Wave Layer */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 transition-all duration-700 ease-out"
                      style={{ height: `${stage.waterLevelPct}%` }}
                    >
                      <svg
                        viewBox="0 0 240 60"
                        preserveAspectRatio="none"
                        className="animate-water-slosh absolute -top-5 left-[-10%] h-8 w-[120%]"
                      >
                        <path
                          d="M0,25 C40,5 80,45 120,25 C160,5 200,45 240,25 L240,60 L0,60 Z"
                          fill="rgba(59, 130, 246, 0.45)"
                        />
                      </svg>
                      <div className="h-full w-full bg-gradient-to-b from-blue-500/45 via-blue-700/60 to-blue-950/85 backdrop-blur-[1px]" />
                    </div>

                    {/* Gentle Water Splashes */}
                    {stage.waterLevelPct > 20 && (
                      <>
                        <div
                          aria-hidden="true"
                          className="animate-splash-pulse pointer-events-none absolute top-10 left-6 h-5 w-5 rounded-full border border-sky-200/45 bg-sky-300/20"
                        />
                        <div
                          aria-hidden="true"
                          className="animate-splash-pulse pointer-events-none absolute top-14 right-7 h-4 w-4 rounded-full border border-white/40 bg-blue-200/20"
                          style={{ animationDelay: '0.8s' }}
                        />
                      </>
                    )}

                    {/* Floating Soap Bubbles */}
                    {BUBBLE_POSITIONS.slice(0, stage.bubbleCount).map((b, i) => (
                      <span
                        key={i}
                        aria-hidden="true"
                        className="animate-bubble-rise pointer-events-none absolute rounded-full border border-white/60 bg-gradient-to-tr from-blue-300/20 to-white/45 shadow-inner"
                        style={{
                          left: b.left,
                          bottom: b.bottom,
                          width: `${b.size}px`,
                          height: `${b.size}px`,
                          animationDelay: b.delay,
                        }}
                      />
                    ))}

                    {/* Glass Porthole Curved Reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-white/30"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 left-6 h-12 w-24 -rotate-25 rounded-full bg-white/15 blur-[2px]"
                    />
                  </div>

                  {/* Door Latch Accent */}
                  <div
                    aria-hidden="true"
                    className="absolute right-0.5 h-10 w-2.5 rounded-l-md bg-gradient-to-b from-slate-400 to-slate-600 shadow"
                  />
                </div>

                {/* Lower Service Plinth */}
                <div className="flex items-center justify-between px-3 pt-1">
                  <span className="font-display text-[11px] font-bold tracking-wider text-slate-600">
                    PRECISION GARMENT CARE
                  </span>
                  <div className="h-3.5 w-10 rounded border border-slate-400/50 bg-slate-200" />
                </div>
              </div>

              {/* Right side crisp garment basket accent */}
              <motion.div
                animate={{
                  y: stage.id === 'fresh' ? -4 : 0,
                }}
                transition={{ duration: 0.5 }}
                className="hidden sm:flex flex-col items-start pl-3 pb-2 shrink-0"
                aria-hidden="true"
              >
                <div className="h-5 w-16 rounded-t-lg border border-blue-200/70 bg-gradient-to-b from-white to-blue-100 shadow" />
                <div className="h-10 w-20 rounded-b-xl border border-slate-300/40 bg-gradient-to-b from-[#1E3A8A] to-[#0A1931] p-1.5 shadow-lg">
                  <div className="grid h-full grid-cols-3 gap-1 opacity-40">
                    <span className="rounded-sm bg-blue-200" />
                    <span className="rounded-sm bg-blue-200" />
                    <span className="rounded-sm bg-blue-200" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Interactive Cycle Transformation Controls & Storytelling */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono text-xs font-semibold text-blue-300 tabular-nums">
                    Stage {stage.step} of 05
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {stage.title}
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/15 text-blue-300">
                  {stage.id === 'fresh' ? (
                    <Check className="h-6 w-6" />
                  ) : stage.id === 'spin' ? (
                    <RotateCw className="h-6 w-6" />
                  ) : stage.id === 'sort' ? (
                    <Sparkles className="h-6 w-6" />
                  ) : (
                    <Droplets className="h-6 w-6" />
                  )}
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-slate-300">
                {stage.description}
              </p>

              {/* Freshness Progress Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                  <span>Garment Freshness Transformation</span>
                  <span className="font-mono text-blue-300 tabular-nums">
                    {stage.freshnessPct}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-sky-300 transition-all duration-500"
                    style={{ width: `${stage.freshnessPct}%` }}
                  />
                </div>
              </div>

              {/* Stage Selector Buttons */}
              <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {CYCLE_STAGES.map((item, idx) => {
                  const isActive = idx === stageIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setIsAutoPlaying(false);
                        setStageIndex(idx);
                      }}
                      className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400 ${
                        isActive
                          ? 'border-blue-400 bg-blue-600/25 text-white shadow-sm'
                          : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="font-mono text-[11px] font-semibold text-blue-300 tabular-nums">
                        {item.step}
                      </span>
                      <span className="mt-0.5 text-xs font-semibold whitespace-nowrap truncate w-full">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
