import {
  businessConfig as defaultBusinessConfig,
  type BusinessConfig,
} from '@/config/business';
import type { FAQItem, Locale } from '@/types';

export function getFaqItems(
  config: BusinessConfig = defaultBusinessConfig
): FAQItem[] {
  const locationEn =
    config.address.locality ||
    config.address.city ||
    config.address.fullAddress.en;
  const locationTa =
    config.address.fullAddress.ta ||
    config.address.locality ||
    config.address.city;

  const hoursEn = config.hours.displayWorkingHours.en;
  const hoursTa = config.hours.displayWorkingHours.ta;

  const phone = config.contact.phone;
  const whatsapp = config.contact.whatsapp;

  const items: FAQItem[] = [
    {
      id: 'faq-breakfast',
      section: 'breakfast',
      question: {
        en: 'What breakfast items are available at Sri Amman Mess?',
        ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் என்னென்ன காலை உணவுகள் கிடைக்கும்?',
      },
      answer: {
        en: 'We serve traditional South Indian morning breakfast including Idly, Dosa, and Pongal.',
        ta: 'இட்லி, தோசை மற்றும் பொங்கல் உள்ளிட்ட பாரம்பரிய தென்னிந்திய காலை உணவுகள் எங்களிடம் கிடைக்கும்.',
      },
    },
    {
      id: 'faq-veg-meals',
      section: 'meals',
      question: {
        en: 'Does Sri Amman Mess serve vegetarian meals?',
        ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் சைவ மதிய உணவு கிடைக்குமா?',
      },
      answer: {
        en: 'Yes, Sri Amman Mess serves traditional South Indian vegetarian meals for lunch.',
        ta: 'ஆம், ஸ்ரீ அம்மன் மெஸ்ஸில் மதிய உணவிற்குப் பாரம்பரிய தென்னிந்திய சைவ மதிய உணவு பரிமாறப்படுகிறது.',
      },
    },
    {
      id: 'faq-non-veg-meals',
      section: 'meals',
      question: {
        en: 'Are non-vegetarian meals available?',
        ta: 'அசைவ மதிய உணவு கிடைக்குமா?',
      },
      answer: {
        en: 'Yes, we serve traditional South Indian non-vegetarian meals along with our signature fish fry.',
        ta: 'ஆம், எங்கள் ஸ்பெஷல் மீன் வறுவலுடன் பாரம்பரிய தென்னிந்திய அசைவ மதிய உணவும் கிடைக்கும்.',
      },
    },
    {
      id: 'faq-signature-dish',
      section: 'fish-fry',
      question: {
        en: 'What is the signature dish of Sri Amman Mess?',
        ta: 'ஸ்ரீ அம்மன் மெஸ்ஸின் ஸ்பெஷல் உணவு எது?',
      },
      answer: {
        en: 'Our signature dish is Traditional South Indian Fish Fry (Meen Varuval), prepared in authentic Tamil Nadu mess style.',
        ta: 'பாரம்பரிய தமிழ்நாடு மெஸ் சுவையில் தயாரிக்கப்படும் மீன் வறுவல் எங்கள் ஸ்பெஷல் உணவாகும்.',
      },
    },
    {
      id: 'faq-location',
      section: 'general',
      question: {
        en: 'Where is Sri Amman Mess located?',
        ta: 'ஸ்ரீ அம்மன் மெஸ் எங்கு அமைந்துள்ளது?',
      },
      answer: {
        en: locationEn
          ? `Sri Amman Mess is located at ${config.address.fullAddress.en || locationEn}. You can also use the Get Directions link on our website to navigate via Google Maps.`
          : 'Our exact restaurant address and Google Maps directions are updated in the Location & Contact sections once finalized by the restaurant.',
        ta: locationTa
          ? `ஸ்ரீ அம்மன் மெஸ் ${locationTa} பகுதியில் அமைந்துள்ளது. Google Maps வழிகாட்டுதல் மூலம் எளிதாக வந்தடையலாம்.`
          : 'உணவகத்தின் துல்லியமான முகவரி மற்றும் Google Maps வழிகாட்டுதல் விரைவில் வெளியிடப்படும்.',
      },
    },
    {
      id: 'faq-hours',
      section: 'general',
      question: {
        en: "What are the restaurant's opening hours?",
        ta: 'உணவகத்தின் திறந்திருக்கும் நேரம் என்ன?',
      },
      answer: {
        en: hoursEn
          ? `Sri Amman Mess is open during: ${hoursEn}.`
          : 'Opening hours, including morning breakfast and afternoon lunch timings, will be displayed here as soon as confirmed by the restaurant.',
        ta: hoursTa
          ? `ஸ்ரீ அம்மன் மெஸ் திறந்திருக்கும் நேரம்: ${hoursTa}.`
          : 'காலை உணவு மற்றும் மதிய உணவு நேரங்கள் உணவகத்தால் உறுதி செய்யப்பட்டவுடன் இங்கே வெளியிடப்படும்.',
      },
    },
    {
      id: 'faq-contact',
      section: 'general',
      question: {
        en: 'How can I contact Sri Amman Mess?',
        ta: 'ஸ்ரீ அம்மன் மெஸ்ஸை எவ்வாறு தொடர்பு கொள்வது?',
      },
      answer: {
        en:
          phone || whatsapp
            ? `You can reach us${phone ? ` by phone at ${phone}` : ''}${phone && whatsapp ? ' or' : ''}${whatsapp ? ` via WhatsApp` : ''} or visit our Contact page.`
            : 'Direct phone and WhatsApp contact buttons will be enabled on our Contact page once the official restaurant numbers are published.',
        ta:
          phone || whatsapp
            ? `எங்கள் தொடர்புப் பக்கத்தின் மூலம்${phone ? ` தொலைபேசி (${phone})` : ''}${whatsapp ? ' மற்றும் வாட்ஸ்அப்' : ''} வழியாக எங்களைத் தொடர்பு கொள்ளலாம்.`
            : 'உணவகத்தின் அதிகாரப்பூர்வ தொலைபேசி மற்றும் வாட்ஸ்அப் எண்கள் வெளியிடப்பட்டவுடன் தொடர்புப் பக்கத்தில் செயல்படுத்தப்படும்.',
      },
    },
  ];

  if (config.confirmedFacilities.takeaway) {
    items.push({
      id: 'faq-takeaway',
      section: 'general',
      question: {
        en: 'Is takeaway / parcel service available?',
        ta: 'பார்சல் (Takeaway) வசதி உள்ளதா?',
      },
      answer: {
        en: 'Yes, takeaway parcel service is available directly at Sri Amman Mess.',
        ta: 'ஆம், ஸ்ரீ அம்மன் மெஸ்ஸில் நேரடியாகப் பார்சல் வசதி உள்ளது.',
      },
    });
  }

  if (config.confirmedFacilities.parking) {
    items.push({
      id: 'faq-parking',
      section: 'general',
      question: {
        en: 'Is parking available near the restaurant?',
        ta: 'உணவகத்தில் வாகன நிறுத்துமிடம் (Parking) உள்ளதா?',
      },
      answer: {
        en: 'Yes, parking facility is available for guests visiting Sri Amman Mess.',
        ta: 'ஆம், ஸ்ரீ அம்மன் மெஸ்ஸுக்கு வரும் வாடிக்கையாளர்களுக்கு வாகன நிறுத்துமிடம் உள்ளது.',
      },
    });
  }

  if (config.confirmedFacilities.paymentMethods) {
    items.push({
      id: 'faq-payments',
      section: 'general',
      question: {
        en: 'What payment methods are accepted?',
        ta: 'என்னென்ன கட்டண முறைகள் ஏற்கப்படுகின்றன?',
      },
      answer: {
        en: config.confirmedFacilities.paymentMethods.en,
        ta: config.confirmedFacilities.paymentMethods.ta,
      },
    });
  }

  return items;
}

export function getFaqBySection(
  section?: FAQItem['section'],
  config: BusinessConfig = defaultBusinessConfig
) {
  const all = getFaqItems(config);
  if (!section) return all;
  return all.filter((item) => item.section === section || item.section === 'general');
}

export function getLocalizedText(text: { en: string; ta: string }, locale: Locale): string {
  return text[locale] || text.en;
}
