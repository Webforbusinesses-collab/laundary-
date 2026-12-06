import { useState } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/laundryData';

interface NavbarProps {
  onBookPickup: (serviceName?: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Our Location', href: '#location' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Navbar({ onBookPickup }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Hello SL Laundry Hub, I would like to book a laundry pickup or ask a question.'
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 sm:h-22 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup (Single line) */}
        <a
          href="#home"
          className="flex items-center gap-3.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded-md"
        >
          <img
            src={BUSINESS_INFO.logoUrl}
            alt="SL Laundry Hub Logo"
            referrerPolicy="no-referrer"
            className="h-16 w-16 sm:h-20 sm:w-20 object-contain shrink-0 py-1"
          />
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0A1931] whitespace-nowrap">
            SL LAUNDRY HUB
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#0A1931] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-blue-700 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: WhatsApp + Book a Pickup + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with SL Laundry Hub on WhatsApp"
            title="Chat on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-600/25 bg-emerald-600 text-white shadow-sm transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <MessageCircle className="h-4.5 w-4.5" />
          </a>

          <button
            type="button"
            onClick={() => onBookPickup()}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0A1931] px-4.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-blue-800 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Book a Pickup
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0A1931] transition-colors hover:bg-slate-100 lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
          >
            <div className="divide-y divide-slate-100">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium text-slate-800 transition-colors hover:text-blue-700"
                >
                  <span>{link.label}</span>
                </a>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookPickup();
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0A1931] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer"
              >
                Book a Pickup
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-[#0A1931] transition-colors hover:bg-slate-100"
              >
                <Phone className="h-4 w-4 text-blue-700" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
