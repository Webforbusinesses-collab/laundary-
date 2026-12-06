import { useState } from 'react';
import { Sparkles, Blinds, BedDouble, Car, Waves } from 'lucide-react';
import { ServiceItem } from '../data/laundryData';

interface ServiceCardVisualProps {
  service: ServiceItem;
}

export default function ServiceCardVisual({ service }: ServiceCardVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (service.imageUrl && !imgError) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={service.imageUrl}
          alt={`${service.name} service at SL Laundry Hub`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1931]/25 via-transparent to-transparent" />
      </div>
    );
  }

  // Bespoke high-craft vector & CSS architectural illustrations for slots beyond the 6-image platform cap
  if (service.visualVariant === 'polishing') {
    return (
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1931] via-[#132C58] to-[#1E40AF] p-6">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-blue-400/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
        />
        <div className="relative flex w-full max-w-[210px] flex-col items-center">
          {/* Silk sheen layered panels */}
          <div className="relative h-28 w-44 rounded-xl border border-white/25 bg-gradient-to-tr from-blue-900/90 via-blue-500/40 to-sky-200/45 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
            <div className="absolute inset-2 rounded-lg border border-white/20 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div className="flex h-full flex-col items-center justify-center text-white">
              <Sparkles className="h-8 w-8 text-sky-200" />
              <span className="mt-2 font-display text-xs font-semibold tracking-wider text-sky-100 uppercase">
                Lustre Finish
              </span>
            </div>
          </div>
          <div className="mt-2.5 h-2 w-32 rounded-full bg-white/20" />
        </div>
      </div>
    );
  }

  if (service.visualVariant === 'curtains') {
    return (
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-slate-100 p-6">
        {/* Window Curtain Pleats Illustration */}
        <div className="relative flex h-36 w-48 flex-col items-center justify-start">
          {/* Chrome curtain rod */}
          <div className="flex w-full items-center justify-between">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
            <div className="h-1.5 flex-1 bg-gradient-to-b from-slate-400 to-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
          </div>
          {/* Pleated drapes */}
          <div className="mt-0.5 grid h-32 w-44 grid-cols-6 gap-1 transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="rounded-b-md bg-gradient-to-r from-blue-800 to-blue-600 shadow-sm" />
            <div className="rounded-b-md bg-gradient-to-r from-blue-700 to-blue-500 shadow-sm" />
            <div className="rounded-b-md bg-gradient-to-r from-sky-100 to-white border-x border-slate-200/80" />
            <div className="rounded-b-md bg-gradient-to-r from-white to-sky-100 border-x border-slate-200/80" />
            <div className="rounded-b-md bg-gradient-to-r from-blue-600 to-blue-800 shadow-sm" />
            <div className="rounded-b-md bg-gradient-to-r from-blue-500 to-blue-700 shadow-sm" />
          </div>
          <Blinds className="sr-only" />
        </div>
      </div>
    );
  }

  if (service.visualVariant === 'bedsheets') {
    return (
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-[#F4F8FF] to-[#DBEAFE] p-6">
        {/* Crisp Folded Linen Stack */}
        <div className="relative flex flex-col items-center transition-transform duration-500 group-hover:-translate-y-1">
          <div className="h-7 w-36 rounded-t-xl border border-blue-200 bg-white shadow-sm flex items-center justify-center">
            <BedDouble className="h-4 w-4 text-blue-700" />
          </div>
          <div className="h-7 w-44 rounded-md border border-blue-300/70 bg-gradient-to-r from-sky-100 via-white to-sky-100 shadow-sm" />
          <div className="h-8 w-48 rounded-md border border-blue-800/20 bg-gradient-to-r from-[#0A1931] via-[#1E40AF] to-[#0A1931] shadow-md" />
          <div className="h-7 w-52 rounded-b-xl border border-slate-300 bg-gradient-to-r from-slate-100 via-white to-slate-200 shadow-lg" />
        </div>
      </div>
    );
  }

  if (service.visualVariant === 'car-covers') {
    return (
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0A1931] p-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_rgba(59,130,246,0.22),_transparent_65%)]"
        />
        {/* Draped Car Cover Silhouette */}
        <div className="relative flex flex-col items-center transition-transform duration-500 group-hover:scale-[1.03]">
          <div className="flex h-24 w-48 items-center justify-center rounded-t-[48px] rounded-b-2xl border border-slate-400/40 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-500 shadow-2xl">
            <Car className="h-10 w-10 text-[#0A1931]" />
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-200 uppercase">
            <span>Weather-Shield Clean</span>
          </div>
        </div>
      </div>
    );
  }

  // Fallback container if any image fails to load
  return (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A1931] to-blue-800 p-6 text-white">
      <Waves className="h-8 w-8 text-blue-200" />
      <span className="mt-2 font-display text-sm font-bold">{service.name}</span>
    </div>
  );
}
