import type { MenuItem } from '@/types';

/**
 * Initialized with confirmed offerings at Sri Amman Mess.
 * Prices are set to null until verified INR pricing is supplied.
 * Additional side dishes should only be added once confirmed by the restaurant.
 */
export const menuItems: MenuItem[] = [
  {
    id: 'idly',
    slug: 'idly',
    name: {
      en: 'Idly',
      ta: 'இட்லி',
    },
    description: {
      en: 'Soft steamed South Indian rice cakes served as a traditional morning breakfast staple.',
      ta: 'பாரம்பரிய காலை உணவாகப் பரிமாறப்படும் மென்மையான ஆவியில் வேகவைத்த இட்லி.',
    },
    category: 'breakfast',
    foodType: 'veg',
    price: null,
    image: '/images/breakfast/idly.jpg',
    imageAlt: {
      en: 'Steamed South Indian Idly served on banana leaf at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் வாழை இலையில் பரிமாறப்படும் இட்லி',
    },
    isAvailable: true,
    isFeatured: true,
    isSignature: false,
    sortOrder: 1,
  },
  {
    id: 'dosa',
    slug: 'dosa',
    name: {
      en: 'Dosa',
      ta: 'தோசை',
    },
    description: {
      en: 'Golden, crisp traditional South Indian fermented rice-lentil crepe served hot for breakfast.',
      ta: 'காலை உணவிற்காகச் சூடாகப் பரிமாறப்படும் மொறுமொறுப்பான பாரம்பரிய தென்னிந்திய தோசை.',
    },
    category: 'breakfast',
    foodType: 'veg',
    price: null,
    image: '/images/breakfast/dosa.jpg',
    imageAlt: {
      en: 'Golden crisp South Indian Dosa served on banana leaf at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் வாழை இலையில் பரிமாறப்படும் தோசை',
    },
    isAvailable: true,
    isFeatured: true,
    isSignature: false,
    sortOrder: 2,
  },
  {
    id: 'pongal',
    slug: 'pongal',
    name: {
      en: 'Pongal',
      ta: 'பொங்கல்',
    },
    description: {
      en: 'Warm, comforting traditional Tamil Nadu breakfast dish prepared in classic mess style.',
      ta: 'பாரம்பரிய தமிழ்நாடு மெஸ் முறையில் தயாரிக்கப்படும் சுவையான காலை நேரப் பொங்கல்.',
    },
    category: 'breakfast',
    foodType: 'veg',
    price: null,
    image: '/images/breakfast/pongal.jpg',
    imageAlt: {
      en: 'Traditional South Indian Pongal served at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் பரிமாறப்படும் பாரம்பரிய பொங்கல்',
    },
    isAvailable: true,
    isFeatured: true,
    isSignature: false,
    sortOrder: 3,
  },
  {
    id: 'vegetarian-meals',
    slug: 'vegetarian-meals',
    name: {
      en: 'Vegetarian Meals',
      ta: 'சைவ மதிய உணவு',
    },
    description: {
      en: 'Traditional South Indian vegetarian lunch meals crafted with authentic Tamil Nadu flavours.',
      ta: 'பாரம்பரிய தமிழ்நாடு சுவையுடன் பரிமாறப்படும் முழுமையான தென்னிந்திய சைவ மதிய உணவு.',
    },
    category: 'veg-meals',
    foodType: 'veg',
    price: null,
    image: '/images/veg-meals/veg-meals.jpg',
    imageAlt: {
      en: 'Traditional South Indian Vegetarian Meals on banana leaf at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் வாழை இலையில் பரிமாறப்படும் சைவ மதிய உணவு',
    },
    isAvailable: true,
    isFeatured: true,
    isSignature: false,
    sortOrder: 4,
  },
  {
    id: 'non-vegetarian-meals',
    slug: 'non-vegetarian-meals',
    name: {
      en: 'Non-Vegetarian Meals',
      ta: 'அசைவ மதிய உணவு',
    },
    description: {
      en: 'Traditional South Indian non-vegetarian lunch meals with rich, comforting homestyle taste.',
      ta: 'வீட்டுச் சுவையுடன் கூடிய பாரம்பரிய தென்னிந்திய அசைவ மதிய உணவு.',
    },
    category: 'non-veg-meals',
    foodType: 'non-veg',
    price: null,
    image: '/images/non-veg-meals/non-veg-meals.jpg',
    imageAlt: {
      en: 'Traditional South Indian Non-Vegetarian Meals at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் பரிமாறப்படும் அசைவ மதிய உணவு',
    },
    isAvailable: true,
    isFeatured: true,
    isSignature: false,
    sortOrder: 5,
  },
  {
    id: 'fish-fry',
    slug: 'fish-fry',
    name: {
      en: 'Signature Fish Fry',
      ta: 'ஸ்பெஷல் மீன் வறுவல்',
    },
    description: {
      en: 'Experience the delicious taste of traditional South Indian fish fry — the signature dish at Sri Amman Mess.',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸின் தனித்துவமான பாரம்பரிய தென்னிந்திய ஸ்பெஷல் மீன் வறுவல்.',
    },
    category: 'signature-specials',
    foodType: 'non-veg',
    price: null,
    image: '/images/fish-fry/signature-fish-fry.jpg',
    imageAlt: {
      en: 'Signature South Indian Fish Fry at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸின் ஸ்பெஷல் மீன் வறுவல்',
    },
    isAvailable: true,
    isFeatured: true,
    isSignature: true,
    sortOrder: 6,
  },
];
