import type { CategoryInfo } from '@/types';

export const foodCategories: CategoryInfo[] = [
  {
    id: 'cat-breakfast',
    slug: 'breakfast',
    menuFilter: 'breakfast',
    href: '/breakfast',
    title: {
      en: 'Morning Breakfast',
      ta: 'காலை உணவு',
    },
    description: {
      en: 'Start your day with traditional South Indian Idly, Dosa, and Pongal served with classic accompaniments.',
      ta: 'இட்லி, தோசை மற்றும் பொங்கல் போன்ற பாரம்பரிய தென்னிந்திய காலை உணவுகளுடன் உங்கள் நாளைத் தொடங்குங்கள்.',
    },
    image: '/images/breakfast/idly.jpg',
    imageAlt: {
      en: 'Traditional South Indian morning breakfast with idly on banana leaf at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் வாழை இலையில் பரிமாறப்படும் பாரம்பரிய தென்னிந்திய காலை உணவு',
    },
    foodType: 'veg',
  },
  {
    id: 'cat-veg-meals',
    slug: 'veg-meals',
    menuFilter: 'veg-meals',
    href: '/veg-meals',
    title: {
      en: 'Vegetarian Meals',
      ta: 'சைவ மதிய உணவு',
    },
    description: {
      en: 'Wholesome traditional Tamil Nadu vegetarian lunch meals served with authentic flavours.',
      ta: 'பாரம்பரிய தமிழ்நாடு சுவையுடன் கூடிய நிறைவான சைவ மதிய உணவு.',
    },
    image: '/images/veg-meals/veg-meals.jpg',
    imageAlt: {
      en: 'Traditional South Indian vegetarian meals on a banana leaf at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் வாழை இலையில் பரிமாறப்படும் பாரம்பரிய சைவ மதிய உணவு',
    },
    foodType: 'veg',
  },
  {
    id: 'cat-non-veg-meals',
    slug: 'non-veg-meals',
    menuFilter: 'non-veg-meals',
    href: '/non-veg-meals',
    title: {
      en: 'Non-Vegetarian Meals',
      ta: 'அசைவ மதிய உணவு',
    },
    description: {
      en: 'Flavourful traditional South Indian non-vegetarian lunch crafted for a satisfying midday meal.',
      ta: 'மனதிற்கு நிறைவான சுவையுடன் கூடிய பாரம்பரிய தென்னிந்திய அசைவ மதிய உணவு.',
    },
    image: '/images/non-veg-meals/non-veg-meals.jpg',
    imageAlt: {
      en: 'Traditional South Indian non-vegetarian meals on banana leaf at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸில் வாழை இலையில் பரிமாறப்படும் பாரம்பரிய அசைவ மதிய உணவு',
    },
    foodType: 'non-veg',
  },
  {
    id: 'cat-fish-fry',
    slug: 'fish-fry',
    menuFilter: 'signature-specials',
    href: '/fish-fry',
    title: {
      en: 'Signature Fish Fry',
      ta: 'ஸ்பெஷல் மீன் வறுவல்',
    },
    description: {
      en: 'Our signature South Indian fish fry, celebrated for its rich traditional taste.',
      ta: 'பாரம்பரிய தென்னிந்திய சுவையில் தனித்துவமான எங்கள் ஸ்பெஷல் மீன் வறுவல்.',
    },
    image: '/images/fish-fry/signature-fish-fry.jpg',
    imageAlt: {
      en: 'Signature South Indian masala fish fry at Sri Amman Mess',
      ta: 'ஸ்ரீ அம்மன் மெஸ்ஸின் ஸ்பெஷல் தென்னிந்திய மீன் வறுவல்',
    },
    foodType: 'non-veg',
  },
];
