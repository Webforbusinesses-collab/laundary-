export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  category: 'garment' | 'household';
  shortDescription: string;
  careNote: string;
  imageUrl?: string;
  visualVariant?: 'polishing' | 'curtains' | 'bedsheets' | 'car-covers';
  iconKey:
    | 'washing'
    | 'dry-cleaning'
    | 'saree'
    | 'polishing'
    | 'ironing'
    | 'curtains'
    | 'bedsheets'
    | 'car-covers';
}

export const BUSINESS_INFO = {
  name: 'SL LAUNDRY HUB',
  shortName: 'SL Laundry Hub',
  tagline: 'Laundry Done Right, On Time.',
  phoneDisplay: '+91 96407 43555',
  phoneHref: 'tel:+919640743555',
  whatsappNumber: '919640743555',
  email: 'sl.laundryhub@gmail.com',
  emailHref: 'mailto:sl.laundryhub@gmail.com',
  address: 'Plot #800, HMDA Layout, Bhagayath Layout, Uppal, Hyderabad, Telangana, India.',
  shortAddress: 'Plot #800, HMDA Layout, Bhagayath Layout, Uppal, Hyderabad',
  googleMapsLink: 'https://maps.app.goo.gl/zmGr5HZteimSjWCq7',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Plot+800,+HMDA+Layout,+Bhagayath+Layout,+Uppal,+Hyderabad,+Telangana&t=&z=16&ie=UTF8&iwloc=&output=embed',
  logoUrl: '/assets/aistudio/Glossy_Laundry_Hub_Emblem_1eff0ef1.png',
  storeVideoUrl: '/assets/aistudio/WhatsApp_Video_2026-12-05_at_7.40.38_PM_5edafd80.mp4',
  heroImageUrl: '/src/assets/images/hero_laundry_studio_1796487692244.jpg',
  deliveryImageUrl: '/src/assets/images/delivery_courier_service_1796487692938.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Configurable 3-day promotional offer matching the SL Laundry Hub flyer.
 * Automatically hides once the 3-day window expires or when enabled is false.
 */
export const OFFER_CONFIG = {
  enabled: true,
  discountLabel: '20% OFF – LIMITED-TIME OFFER!',
  headline: '20% OFF on Laundry & Garment Care',
  description:
    'Celebrate with our 3-day special offer at SL Laundry Hub, Uppal. Enjoy 20% off across washing, dry cleaning, saree rolling, and household fabric care.',
  startDateIso: '2026-12-05T00:00:00',
  durationDays: 3,
} as const;

export interface OfferStatus {
  isActive: boolean;
  daysLeft: number;
  hoursLeft: number;
  minutesLeft: number;
  validThroughLabel: string;
}

export function getActiveOfferStatus(now: Date = new Date()): OfferStatus {
  if (!OFFER_CONFIG.enabled) {
    return {
      isActive: false,
      daysLeft: 0,
      hoursLeft: 0,
      minutesLeft: 0,
      validThroughLabel: '',
    };
  }

  const startMs = new Date(OFFER_CONFIG.startDateIso).getTime();
  const endMs = startMs + OFFER_CONFIG.durationDays * 24 * 60 * 60 * 1000;
  const currentMs = now.getTime();

  if (Number.isNaN(startMs) || currentMs < startMs || currentMs > endMs) {
    return {
      isActive: false,
      daysLeft: 0,
      hoursLeft: 0,
      minutesLeft: 0,
      validThroughLabel: '',
    };
  }

  const diffMs = Math.max(0, endMs - currentMs);
  const daysLeft = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hoursLeft = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutesLeft = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  const endDate = new Date(endMs);
  const validThroughLabel = endDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return {
    isActive: true,
    daysLeft,
    hoursLeft,
    minutesLeft,
    validThroughLabel,
  };
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'washing',
    number: '01',
    name: 'Washing',
    category: 'garment',
    shortDescription:
      'Thorough everyday washing with fabric-safe detergents, colour separation, and hygienic rinse cycles.',
    careNote: 'Daily wear, shirts, denim & casual cottons',
    imageUrl: '/src/assets/images/service_washing_care_1796487690061.jpg',
    iconKey: 'washing',
  },
  {
    id: 'dry-cleaning',
    number: '02',
    name: 'Dry Cleaning',
    category: 'garment',
    shortDescription:
      'Specialised solvent-based cleaning engineered for suits, blazers, delicate weaves, and occasion attire.',
    careNote: 'Structured tailoring, woollens & designer wear',
    imageUrl: '/src/assets/images/service_dry_cleaning_1796487691027.jpg',
    iconKey: 'dry-cleaning',
  },
  {
    id: 'saree-rolling',
    number: '03',
    name: 'Saree Rolling',
    category: 'garment',
    shortDescription:
      'Careful traditional rolling and finishing that keeps Kanjivaram, Banarasi, and silk drapes crisp and creaseless.',
    careNote: 'Silk sarees, zari borders & heirloom weaves',
    imageUrl: '/src/assets/images/service_saree_rolling_1796487691208.jpg',
    iconKey: 'saree',
  },
  {
    id: 'polishing',
    number: '04',
    name: 'Polishing',
    category: 'garment',
    shortDescription:
      'Dedicated garment polishing treatment to restore surface sheen, smoothness, and tailored drape to fine fabrics.',
    careNote: 'Silk lustre, ethnic wear & formal finishes',
    imageUrl: '/src/assets/images/service_polishing_care_1796488910013.jpg',
    visualVariant: 'polishing',
    iconKey: 'polishing',
  },
  {
    id: 'ironing-steam',
    number: '05',
    name: 'Ironing & Steam Ironing',
    category: 'garment',
    shortDescription:
      'Precision temperature-controlled steam pressing that removes deep creases while protecting delicate fibres.',
    careNote: 'Business shirts, trousers & crisp pleats',
    imageUrl: '/src/assets/images/service_steam_ironing_1796487692172.jpg',
    iconKey: 'ironing',
  },
  {
    id: 'curtain-washing',
    number: '06',
    name: 'Curtain Washing',
    category: 'household',
    shortDescription:
      'Deep dust, allergen, and odour extraction for heavy blackout panels, sheer drapes, and pleated window curtains.',
    careNote: 'Sheer voile, heavy jacquard & eyelet panels',
    imageUrl: '/src/assets/images/service_curtain_washing_1796489028506.jpg',
    visualVariant: 'curtains',
    iconKey: 'curtains',
  },
  {
    id: 'bedsheets-washing',
    number: '07',
    name: 'Bedsheets Washing',
    category: 'household',
    shortDescription:
      'Hygienic fresh-water laundering, gentle softening, and crisp neat folding for household bed linens and pillowcases.',
    careNote: 'King/queen sheets, duvet covers & guest linens',
    imageUrl: '/src/assets/images/service_bedsheets_washing_1796488910101.jpg',
    visualVariant: 'bedsheets',
    iconKey: 'bedsheets',
  },
  {
    id: 'car-covers',
    number: '08',
    name: 'Car Covers',
    category: 'household',
    shortDescription:
      'Heavy-duty wash and outdoor grime removal designed for multi-layer waterproof and dust-resistant vehicle covers.',
    careNote: 'Sedan, SUV & hatchback protective covers',
    imageUrl: '/src/assets/images/service_car_covers_1796488911583.jpg',
    visualVariant: 'car-covers',
    iconKey: 'car-covers',
  },
];

export const HERO_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Free Home Delivery',
    detail: 'Doorstep pickup & drop',
  },
  {
    number: '02',
    title: 'Professional Laundry Care',
    detail: 'Fabric-safe hygiene',
  },
  {
    number: '03',
    title: 'Multiple Garment Care Services',
    detail: '8 specialised treatments',
  },
  {
    number: '04',
    title: 'Convenient Pickup and Delivery',
    detail: 'Scheduled around your day',
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'free-delivery',
    title: 'Free Home Delivery',
    description:
      'Enjoy complimentary doorstep pickup and delivery across Uppal and neighbouring localities, saving you trips and time.',
    iconKey: 'truck',
  },
  {
    id: 'multiple-services',
    title: 'Multiple Laundry Services',
    description:
      'From everyday washing and steam ironing to saree rolling and polishing, find all eight garment services under one roof.',
    iconKey: 'layers',
  },
  {
    id: 'convenient-service',
    title: 'Convenient Customer Service',
    description:
      'Quick WhatsApp booking, direct phone support, and transparent scheduling designed to keep laundry effortless.',
    iconKey: 'clock',
  },
  {
    id: 'professional-care',
    title: 'Professional Garment Care',
    description:
      'Thoughtful sorting, fabric-appropriate detergents, and gentle finishing to preserve colour, texture, and longevity.',
    iconKey: 'shield',
  },
  {
    id: 'household-fabrics',
    title: 'Household Fabric Cleaning',
    description:
      'Dedicated capacity for bulky home textiles including curtains, bedsheets, and heavy outdoor car covers.',
    iconKey: 'home',
  },
  {
    id: 'uppal-location',
    title: 'Convenient Uppal Location',
    description:
      'Easily accessible storefront at Plot #800, HMDA Layout, Bhagayath Layout, Uppal for walk-in drop-offs and collections.',
    iconKey: 'mappin',
  },
] as const;

export const TICKER_SERVICES = [
  'WASHING',
  'DRY CLEANING',
  'SAREE ROLLING',
  'POLISHING',
  'IRONING & STEAM IRONING',
  'CURTAIN WASHING',
  'BEDSHEETS WASHING',
  'CAR COVERS',
] as const;

export const TICKER_PROMISE = [
  'FREE HOME DELIVERY',
  'PROFESSIONAL GARMENT CARE',
  'FRESHNESS YOU CAN TRUST',
  'SL LAUNDRY HUB',
] as const;
