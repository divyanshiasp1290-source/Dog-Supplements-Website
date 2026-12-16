export type ProductGroup = 'launch' | 'gut' | 'joint-coat' | 'care-calm';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  group: ProductGroup;
  isLaunchPriority?: boolean;
  featuredCollection?: boolean;
  stageLabel: string;
  focusArea: string;
  sourceManufacturer: string;
  sourceProductTitle: string;
  sourceUrl: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'daily-multivitamin-soft-chews',
    name: 'Dog Daily Multivitamin Soft Chews',
    subtitle: 'Foundational Daily Soft Chews',
    description:
      'An everyday soft chew concept designed to complement regular meals with balanced daily nutritional support.',
    image: '/images/products/01-multivitamin.png',
    group: 'launch',
    isLaunchPriority: true,
    stageLabel: 'First Intended Launch Product',
    focusArea: 'Daily Nutrition',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'Adult Daily Care Soft Chews (10-in-1 All-in-One)',
    sourceUrl: 'https://naturvet.com/products/draft-adult-daily-care-soft-chews',
  },
  {
    id: 'probiotic-prebiotic-soft-chews',
    name: 'Dog Probiotic & Prebiotic Soft Chews',
    subtitle: 'Daily Digestive Soft Chews',
    description:
      'A soft chew concept crafted to help maintain everyday digestive comfort and routine gut balance.',
    image: '/images/products/02-probiotic-chews.png',
    group: 'gut',
    featuredCollection: true,
    stageLabel: 'Proposed Future Concept',
    focusArea: 'Gut Health & Digestion',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'Advanced Probiotics & Enzymes Soft Chews',
    sourceUrl: 'https://naturvet.com/products/advanced-probiotics-enzymes-soft-chew',
  },
  {
    id: 'probiotic-powder',
    name: 'Dog Probiotic Powder',
    subtitle: 'Meal-Topper Gut Blend',
    description:
      'An easy-to-serve meal topper powder concept intended to support daily digestive harmony for dogs of all sizes.',
    image: '/images/products/03-probiotic-powder.png',
    group: 'gut',
    stageLabel: 'Proposed Future Concept',
    focusArea: 'Gut Health & Digestion',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'Advanced Probiotics & Enzymes Powder',
    sourceUrl: 'https://naturvet.com/products/advanced-probiotics-enzymes-powder',
  },
  {
    id: 'digestive-enzyme-pumpkin-fiber-powder',
    name: 'Dog Digestive Enzyme & Pumpkin Fiber Powder',
    subtitle: 'Gentle Mealtime Fiber Powder',
    description:
      'A gentle daily powder concept centered around digestive enzymes and pumpkin fiber for smooth mealtime digestion.',
    image: '/images/products/04-digestive-pumpkin-powder.png',
    group: 'gut',
    stageLabel: 'Proposed Future Concept',
    focusArea: 'Gut Health & Digestion',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'No Scoot® Powder with Pumpkin (Visual Reference)',
    sourceUrl: 'https://naturvet.com/products/no-scoot-r-supplement-powder',
  },
  {
    id: 'hip-joint-support-soft-chews',
    name: 'Dog Hip & Joint Support Soft Chews',
    subtitle: 'Everyday Mobility Soft Chews',
    description:
      'A daily soft chew concept created to support comfortable movement, flexibility, and active play through the years.',
    image: '/images/products/05-hip-joint.png',
    group: 'joint-coat',
    featuredCollection: true,
    stageLabel: 'Proposed Future Concept',
    focusArea: 'Joint Support',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'Senior Advanced Joint Care Soft Chews',
    sourceUrl: 'https://naturvet.com/products/senior-advanced-joint-health-soft-chews',
  },
  {
    id: 'fish-oil-omega-3-liquid-supplement',
    name: 'Dog Fish Oil / Omega-3 Liquid Supplement',
    subtitle: 'Apothecary Liquid Meal Topper',
    description:
      'A convenient liquid meal-topper concept featuring fish oil and omega-3s to support coat luster and general wellness.',
    image: '/images/products/06-fish-oil.png',
    group: 'joint-coat',
    stageLabel: 'Proposed Future Concept',
    focusArea: 'Skin & Coat',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'Salmon Oil for Dogs and Cats',
    sourceUrl: 'https://naturvet.com/products/salmon-oil',
  },
  {
    id: 'skin-coat-soft-chews',
    name: 'Dog Skin & Coat Soft Chews',
    subtitle: 'Coat Nourishment Soft Chews',
    description:
      'A soft chew concept developed to help nourish healthy-looking skin and a soft, resilient coat as part of daily care.',
    image: '/images/products/07-skin-coat.png',
    group: 'joint-coat',
    stageLabel: 'Proposed Future Concept',
    focusArea: 'Skin & Coat',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'Omega-Gold Skin & Coat Soft Chews',
    sourceUrl: 'https://naturvet.com/products/omega-gold',
  },
  {
    id: 'dental-oral-care-chews',
    name: 'Dog Dental & Oral Care Chews',
    subtitle: 'Daily Oral Hygiene Soft Chews',
    description:
      'A daily chew concept made for oral hygiene routines and fresher everyday breath.',
    image: '/images/products/08-dental-chews.png',
    group: 'care-calm',
    stageLabel: 'Proposed Future Concept',
    focusArea: 'Oral Care',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'ProDen PlaqueOff® Small & Medium Breed Dog Soft Chew',
    sourceUrl: 'https://naturvet.com/products/proden-plaqueoff-small-medium-breed-dog-soft-chew',
  },
  {
    id: 'calming-stress-support-soft-chews',
    name: 'Dog Calming & Stress Support Soft Chews',
    subtitle: 'Soothing Composure Soft Chews',
    description:
      'A soothing soft chew concept tailored for everyday composure during travel, routine changes, or busy households.',
    image: '/images/products/09-calming-chews.png',
    group: 'care-calm',
    featuredCollection: true,
    stageLabel: 'Proposed Future Concept',
    focusArea: 'Calming & Balance',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'Quiet Moments® Calming Soft Chews',
    sourceUrl: 'https://naturvet.com/products/quiet-moments-r-dog-calming-aid-soft-chews',
  },
  {
    id: 'allergy-immune-support-soft-chews',
    name: 'Dog Allergy & Immune Support Soft Chews',
    subtitle: 'Seasonal Comfort Soft Chews',
    description:
      'A daily soft chew concept designed to support seasonal comfort and balanced everyday immune wellness.',
    image: '/images/products/10-allergy-immune.png',
    group: 'care-calm',
    stageLabel: 'Proposed Future Concept',
    focusArea: 'Seasonal & Immune Care',
    sourceManufacturer: 'Garmon Corp (NaturVet)',
    sourceProductTitle: 'Aller-911® Allergy Aid Soft Chews',
    sourceUrl: 'https://naturvet.com/products/aller-911-r-allergy-aid-soft-chews',
  },
];

export const LAUNCH_PRODUCT = PRODUCTS.find((product) => product.isLaunchPriority)!;
export const GUT_PRODUCTS = PRODUCTS.filter((product) => product.group === 'gut');
export const JOINT_COAT_PRODUCTS = PRODUCTS.filter((product) => product.group === 'joint-coat');
export const CARE_CALM_PRODUCTS = PRODUCTS.filter((product) => product.group === 'care-calm');
export const COLLECTION_PREVIEW_PRODUCTS = PRODUCTS.filter((product) => product.featuredCollection);

export interface WellnessCategory {
  numeral: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  href: string;
  isStudioProduct?: boolean;
}

export const WELLNESS_CATEGORIES: WellnessCategory[] = [
  {
    numeral: 'I',
    title: 'Daily Nutrition',
    caption: 'Balanced daily essentials tailored to the morning and evening bowl.',
    image: '/images/real-home-dog.jpg',
    alt: 'Calm dog resting on a sunlit pet bed beside a bay window',
    href: '/products?category=launch',
  },
  {
    numeral: 'II',
    title: 'Gut Health & Digestion',
    caption: 'Gentle chews and powders designed for calm digestive rhythm.',
    image: '/images/products/04-digestive-pumpkin-powder.png',
    alt: 'Digestive pumpkin powder supplement jar visual reference',
    href: '/products?category=gut',
    isStudioProduct: true,
  },
  {
    numeral: 'III',
    title: 'Joint Support',
    caption: 'Thoughtful mobility care for active trails and comfortable rest.',
    image: '/images/real-active-dog.jpg',
    alt: 'Healthy black-and-white dog running across a sunlit green field',
    href: '/products?category=joint-coat',
  },
  {
    numeral: 'IV',
    title: 'Skin & Coat',
    caption: 'Nourishing omega-3 and soft chew care for a resilient coat.',
    image: '/images/products/06-fish-oil.png',
    alt: 'Salmon oil liquid supplement pump bottle visual reference',
    href: '/products?category=joint-coat',
    isStudioProduct: true,
  },
];

export const LIFESTYLE_PHOTO_SOURCES = [
  {
    asset: '/images/real-hero-golden.jpg',
    photographer: 'Jenny Marvin',
    url: 'https://unsplash.com/photos/bokeh-photography-of-adult-golden-retriever-OJB4PA87fzY',
  },
  {
    asset: '/images/real-hero-golden-alt.jpg',
    photographer: 'Helena Lopes',
    url: 'https://unsplash.com/photos/a-golden-retriever-sits-on-a-path-outdoors-uK6OxK-EvRc',
  },
  {
    asset: '/images/real-owner-dog-walk.jpg',
    photographer: 'Phil Hearing',
    url: 'https://unsplash.com/photos/woman-walking-dog-on-path-at-sunset-fMCOC4tswBk',
  },
  {
    asset: '/images/real-home-dog.jpg',
    photographer: 'Matthew Hamilton',
    url: 'https://unsplash.com/photos/dog-lying-on-pet-bed-near-window-with-sun-passing-through-s1YHaZhC--Y',
  },
  {
    asset: '/images/real-active-dog.jpg',
    photographer: 'Alyssa Graham',
    url: 'https://unsplash.com/photos/a-black-and-white-dog-running-across-a-field-jA1AcaQN2v0',
  },
  {
    asset: '/images/real-senior-lab.jpg',
    photographer: 'Reba Spike',
    url: 'https://unsplash.com/photos/yellow-labrador-retriever-lying-on-floor-FnMh0z-IeBY',
  },
];
