import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Phone, Play, Pause, Volume2, VolumeX, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/laundryData';

export default function LocationSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <section id="location" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase">
            Our Location
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A1931] text-balance sm:text-4xl">
            Visit SL Laundry Hub
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Find us at our convenient Uppal location. Visit our store for your laundry and
            garment-care needs.
          </p>
        </div>

        {/* 2-Column Split: Real Storefront Video + Embedded Map & Directions */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Real Shop Storefront Video Gallery Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#0A1931] shadow-lg shadow-slate-900/10 lg:col-span-7"
          >
            <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] overflow-hidden bg-slate-950 group">
              {!videoError ? (
                <video
                  ref={videoRef}
                  src={BUSINESS_INFO.storeVideoUrl}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => setVideoError(true)}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
                  aria-label="Actual storefront video of SL Laundry Hub in Uppal, Hyderabad"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center p-8 text-center text-white">
                  <MapPin className="h-10 w-10 text-blue-300" />
                  <p className="mt-3 font-display text-lg font-bold">SL Laundry Hub Storefront</p>
                  <p className="mt-1 max-w-sm text-sm text-slate-300">{BUSINESS_INFO.address}</p>
                </div>
              )}

              {/* Contrast Scrim & Controls */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061021]/90 via-[#061021]/45 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-blue-200 uppercase">
                    Actual Storefront · Uppal
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                    SL Laundry Hub Premises
                  </p>
                </div>

                {!videoError && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause storefront video' : 'Play storefront video'}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-[#0A1931]/80 text-white backdrop-blur-sm transition-colors hover:bg-blue-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute storefront video' : 'Mute storefront video'}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-[#0A1931]/80 text-white backdrop-blur-sm transition-colors hover:bg-blue-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Google Maps Embed + Direct Address & Directions Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F8FF] lg:col-span-5"
          >
            {/* Interactive Google Maps Frame */}
            <div className="relative h-60 w-full border-b border-slate-200 bg-slate-200 sm:h-64">
              <iframe
                title="SL Laundry Hub Uppal Location Map"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>

            {/* Address & Direct Action Buttons */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-blue-700 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0A1931]">
                      Store Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a
                  href={BUSINESS_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0A1931] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-700"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0A1931] transition-colors hover:border-blue-700 hover:text-blue-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-700"
                >
                  <Phone className="h-4 w-4 text-blue-700" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
