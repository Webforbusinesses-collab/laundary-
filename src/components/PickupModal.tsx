import { useEffect, useState, type FormEvent } from 'react';
import { X, MessageCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from '../data/laundryData';

interface PickupModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export default function PickupModal({ isOpen, initialService, onClose }: PickupModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || SERVICES[0].name);
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappMessage = [
    'Hello SL Laundry Hub, I would like to book a Free Home Delivery pickup:',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Service: ${service}`,
    `Address: ${address.trim()}`,
  ].join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[\s\-+()]/g, '');
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^\d{10,13}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!address.trim() || address.trim().length < 5) {
      setError('Please enter your pickup address in Uppal.');
      return;
    }
    setError('');
    setConfirmed(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061021]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pickup-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close pickup booking modal"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0A1931] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmed ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 id="pickup-modal-title" className="mt-4 font-display text-2xl font-bold text-[#0A1931]">
              Pickup Request Ready
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Tap below to send your booking directly to SL Laundry Hub on WhatsApp for quick
              doorstep pickup.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Booking on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(false);
                  onClose();
                }}
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Free Home Delivery
              </p>
              <h3
                id="pickup-modal-title"
                className="mt-1 font-display text-2xl font-extrabold text-[#0A1931]"
              >
                Book a Free Pickup
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {BUSINESS_INFO.shortAddress} · {BUSINESS_INFO.phoneDisplay}
              </p>
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="modal-name" className="block text-sm font-semibold text-slate-800">
                Full Name
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label htmlFor="modal-phone" className="block text-sm font-semibold text-slate-800">
                Mobile Number
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 96407 43555"
                className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700"
              />
            </div>

            <div>
              <label htmlFor="modal-service" className="block text-sm font-semibold text-slate-800">
                Primary Service
              </label>
              <select
                id="modal-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-700"
              >
                {SERVICES.map((srv) => (
                  <option key={srv.id} value={srv.name}>
                    {srv.name}
                  </option>
                ))}
                <option value="Multiple Services">Multiple Services</option>
              </select>
            </div>

            <div>
              <label htmlFor="modal-address" className="block text-sm font-semibold text-slate-800">
                Pickup Address
              </label>
              <input
                id="modal-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Flat No., Area in Uppal"
                className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#0A1931] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer"
              >
                Confirm Pickup Details
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
