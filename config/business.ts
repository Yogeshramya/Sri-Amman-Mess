export interface LocalizedText {
  en: string;
  ta: string;
}

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface DailyHours {
  day: DayOfWeek;
  /** 24-hour format HH:mm (e.g. "07:00"), or null if closed / unconfigured */
  open: string | null;
  /** 24-hour format HH:mm (e.g. "16:00"), or null if closed / unconfigured */
  close: string | null;
  isClosed: boolean;
}

export interface BusinessConfig {
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  category: LocalizedText;
  foodCategory: LocalizedText;
  signatureDish: LocalizedText;
  websiteDomain: string;
  logoPath: string;
  ogImagePath: string;
  priceRange: string | null;
  menuPdfUrl: string | null;
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
  };
  address: {
    street: string;
    locality: string;
    city: string;
    district: string;
    state: string;
    postalCode: string;
    country: string;
    fullAddress: LocalizedText;
  };
  geo: {
    latitude: number | null;
    longitude: number | null;
  };
  maps: {
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
    googleBusinessProfileUrl: string;
    googleReviewUrl: string;
  };
  hours: {
    timezone: 'Asia/Kolkata';
    displayWorkingHours: LocalizedText;
    breakfastTimings: LocalizedText;
    lunchTimings: LocalizedText;
    schedule: DailyHours[];
  };
  social: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  developer: {
    name: string;
    url: string;
  };
  analytics: {
    gaId: string;
    googleSiteVerification: string;
  };
  /** Confirmed operational details — keep false/empty until verified by owner */
  confirmedFacilities: {
    takeaway: boolean;
    parking: boolean;
    delivery: boolean;
    paymentMethods: LocalizedText | null;
  };
}

/**
 * Centralized business configuration for Sri Amman Mess.
 * Leave unconfirmed fields empty ("") or null so they remain hidden
 * and related actions stay disabled until verified owner data is entered.
 */
export const businessConfig: BusinessConfig = {
  name: {
    en: 'Sri Amman Mess',
    ta: 'ஸ்ரீ அம்மன் மெஸ்',
  },
  tagline: {
    en: 'Authentic Taste. Traditional Food.',
    ta: 'பாரம்பரிய சுவை, மனதிற்கு நிறைவான உணவு',
  },
  description: {
    en: 'Traditional South Indian restaurant serving morning breakfast, authentic vegetarian meals, non-vegetarian meals, and our signature fish fry.',
    ta: 'காலை உணவு, பாரம்பரிய சைவ மற்றும் அசைவ மதிய உணவு மற்றும் எங்கள் ஸ்பெஷல் மீன் வறுவல் வழங்கும் பாரம்பரிய தென்னிந்திய உணவகம்.',
  },
  category: {
    en: 'South Indian Restaurant',
    ta: 'தென்னிந்திய உணவகம்',
  },
  foodCategory: {
    en: 'Vegetarian & Non-Vegetarian',
    ta: 'சைவம் மற்றும் அசைவம்',
  },
  signatureDish: {
    en: 'Fish Fry',
    ta: 'மீன் வறுவல்',
  },
  websiteDomain: process.env.NEXT_PUBLIC_SITE_URL || 'https://sriammanmess.in',
  logoPath: '/logo.png',
  ogImagePath: '/images/restaurant/hero-banana-leaf.jpg',
  priceRange: null,
  menuPdfUrl: null,

  contact: {
    phone: '',
    whatsapp: '',
    email: '',
  },

  address: {
    street: '',
    locality: '',
    city: '',
    district: '',
    state: 'Tamil Nadu',
    postalCode: '',
    country: 'IN',
    fullAddress: {
      en: '',
      ta: '',
    },
  },

  geo: {
    latitude: null,
    longitude: null,
  },

  maps: {
    googleMapsUrl: '',
    googleMapsEmbedUrl: '',
    googleBusinessProfileUrl: '',
    googleReviewUrl: '',
  },

  hours: {
    timezone: 'Asia/Kolkata',
    displayWorkingHours: {
      en: '',
      ta: '',
    },
    breakfastTimings: {
      en: '',
      ta: '',
    },
    lunchTimings: {
      en: '',
      ta: '',
    },
    /** Populate with confirmed open/close times (24h HH:mm) to enable live Open/Closed status */
    schedule: [],
  },

  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },

  developer: {
    name: 'YR Digital Enterprises',
    url: 'https://yrdigitalenterprises.in',
  },

  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || '',
    googleSiteVerification: process.env.GOOGLE_SITE_VERIFICATION || '',
  },

  confirmedFacilities: {
    takeaway: false,
    parking: false,
    delivery: false,
    paymentMethods: null,
  },
};
