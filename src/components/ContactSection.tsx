import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Navigation, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from '../data/laundryData';

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  address: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: SERVICES[0].name,
    address: '',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const cleanPhone = data.phone.replace(/[\s\-+()]/g, '');
    if (!cleanPhone || !/^\d{10,13}$/.test(cleanPhone)) {
      next.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.address.trim() || data.address.trim().length < 5) {
      next.address = 'Please enter your pickup address or locality in Uppal.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData(form);
    }
  };

  const buildStructuredWhatsAppMessage = (data: FormState) => {
    return [
      `Hello SL Laundry Hub, I would like to request a pickup / enquiry:`,
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : null,
      `Service: ${data.service}`,
      `Pickup Address: ${data.address.trim()}`,
      data.notes.trim() ? `Notes: ${data.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  return (
    <section id="contact" className="bg-[#F4F8FF] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Contact Information */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase">
                Contact Us
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A1931] text-balance sm:text-4xl">
                Schedule a Pickup or Reach Our Uppal Store.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Have a question about delicate saree rolling, bulk curtains, or free home delivery?
                Call us, message us on WhatsApp, or send an enquiry.
              </p>

              <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-start gap-4 p-5 transition-colors hover:bg-slate-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F8FF] text-blue-700 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      Phone
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-[#0A1931]">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl('Hello SL Laundry Hub, I have an enquiry about your laundry services.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 transition-colors hover:bg-slate-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      WhatsApp Chat &amp; Pickup
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-[#0A1931]">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.emailHref}
                  className="flex items-start gap-4 p-5 transition-colors hover:bg-slate-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F8FF] text-blue-700 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      Email
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-[#0A1931] break-all">
                      {BUSINESS_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F8FF] text-blue-700 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      Store Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">
                      {BUSINESS_INFO.address}
                    </p>
                    <a
                      href={BUSINESS_INFO.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-[#0A1931]"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>Open Google Maps Directions</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact & Pickup Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
              {submittedData ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#0A1931]">
                    Enquiry Ready for Pickup
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you, <span className="font-semibold text-[#0A1931]">{submittedData.name}</span>.
                    Send your details directly to our WhatsApp desk for immediate pickup
                    confirmation, or call us at {BUSINESS_INFO.phoneDisplay}.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(buildStructuredWhatsAppMessage(submittedData))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp Now</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setForm({
                          name: '',
                          phone: '',
                          email: '',
                          service: SERVICES[0].name,
                          address: '',
                          notes: '',
                        });
                      }}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0A1931] transition-colors hover:bg-slate-50 cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0A1931]">
                      Book a Free Pickup or Send an Enquiry
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Fill out your details below and we will confirm your pickup slot.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Your name"
                        className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-700 ${
                          errors.name ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 98765 43210"
                        className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-700 ${
                          errors.phone ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Email Address <span className="text-xs font-normal text-slate-400">(Optional)</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-700 ${
                          errors.email ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-700"
                      >
                        {SERVICES.map((srv) => (
                          <option key={srv.id} value={srv.name}>
                            {srv.name}
                          </option>
                        ))}
                        <option value="Multiple Services">Multiple Services</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-address"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Pickup Address / Locality <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => {
                        setForm({ ...form, address: e.target.value });
                        if (errors.address) setErrors({ ...errors, address: undefined });
                      }}
                      placeholder="House / Flat No., Street, Uppal, Hyderabad"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-700 ${
                        errors.address ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Garment Details or Preferred Pickup Time
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="E.g., 2 silk sarees for rolling, 5 office shirts for steam ironing, evening pickup after 5 PM"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-700"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-xl bg-[#0A1931] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                    >
                      Book a Pickup
                    </button>

                    <a
                      href={buildWhatsAppUrl(buildStructuredWhatsAppMessage(form))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Directly</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
