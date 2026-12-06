import { Phone, Mail, MapPin, Navigation } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/laundryData';

interface FooterProps {
  onSelectService: (serviceName: string) => void;
}

export default function Footer({ onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#061021] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-4">
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="SL Laundry Hub Logo"
                referrerPolicy="no-referrer"
                className="h-24 w-24 object-contain shrink-0"
              />
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight text-white">
                  SL LAUNDRY HUB
                </p>
                <p className="text-xs font-medium text-blue-300">{BUSINESS_INFO.tagline}</p>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Professional laundry and specialised garment care in Uppal, Hyderabad — designed to
              keep your daily wear, silk sarees, and household fabrics clean, fresh, and delivered
              on time.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#location" className="transition-colors hover:text-white">
                  Our Location
                </a>
              </li>
              <li>
                <a href="#why-us" className="transition-colors hover:text-white">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* All Eight Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="text-left text-slate-300 transition-colors hover:text-white cursor-pointer"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Directions */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Store Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white break-all"
              >
                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </a>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 text-blue-400 shrink-0" />
                <span className="leading-relaxed text-slate-400">{BUSINESS_INFO.address}</span>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Get Google Maps Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.shortName}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
