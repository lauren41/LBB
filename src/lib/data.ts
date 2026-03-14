
import { PlaceHolderImages } from './placeholder-images';

export const services = [
  {
    id: 'injectables',
    category: 'Injectables',
    title: 'Dermal Fillers',
    description: 'Restore volume and smooth lines for a natural, refreshed appearance.',
    benefits: ['Volume restoration', 'Natural-looking results', 'Minimal downtime'],
    image: PlaceHolderImages.find(img => img.id === 'service-injectables')?.imageUrl
  },
  {
    id: 'botox',
    category: 'Injectables',
    title: 'Neurotoxins',
    description: 'Smooth expression lines and prevent new wrinkles with precision treatments.',
    benefits: ['Softens wrinkles', 'Quick procedure', 'Prevents future aging'],
    image: PlaceHolderImages.find(img => img.id === 'service-injectables')?.imageUrl
  },
  {
    id: 'moxi',
    category: 'Laser Treatments',
    title: 'MOXI™ Laser',
    description: 'A gentle approach to laser skin rejuvenation for all skin types.',
    benefits: ['Improves texture', 'Brightness boost', 'Year-round treatment'],
    image: PlaceHolderImages.find(img => img.id === 'service-laser')?.imageUrl
  },
  {
    id: 'facials',
    category: 'Facials',
    title: 'Signature Hydrafacial',
    description: 'Deeply cleanse, extract, and hydrate the skin through our super serums.',
    benefits: ['Instant glow', 'Unclogs pores', 'Hydrating'],
    image: PlaceHolderImages.find(img => img.id === 'service-facial')?.imageUrl
  }
];

export const providers = [
  {
    id: 'lauren-bays',
    name: 'Lauren Bays',
    title: 'Founder & Aesthetic Specialist',
    bio: 'With over a decade of experience in medical aesthetics, Lauren specializes in natural-looking rejuvenation and personalized skincare plans.',
    specialties: ['Injectables', 'Skin Rejuvenation', 'Clinical Strategy'],
    image: PlaceHolderImages.find(img => img.id === 'provider-1')?.imageUrl
  },
  {
    id: 'team-member-1',
    name: 'Sarah Jenkins',
    title: 'Lead Aesthetician',
    bio: 'Sarah is passionate about transformative skin treatments and medical-grade skincare that delivers lasting results.',
    specialties: ['Laser Treatments', 'Facials', 'Chemical Peels'],
    image: PlaceHolderImages.find(img => img.id === 'provider-2')?.imageUrl
  }
];

export const productLines = [
  {
    id: 'line-1',
    name: 'SkinCeuticals',
    description: 'Advanced skincare backed by science. Born from decades of skin cancer research that led to pivotal breakthroughs in antioxidants, these high-potency formulas are concentrated in pure actives.',
    image: PlaceHolderImages.find(img => img.id === 'product-1')?.imageUrl
  },
  {
    id: 'line-2',
    name: 'ZO Skin Health',
    description: 'Innovative skincare solutions that optimize skin health based on the latest advances in skin therapy technologies, unique delivery systems, and bioengineered complexes.',
    image: PlaceHolderImages.find(img => img.id === 'product-2')?.imageUrl
  },
  {
    id: 'line-3',
    name: 'Revision Skincare',
    description: 'Professional-grade products formulated to provide visible results while maintaining the long-term health of your skin through unique, clinically-proven ingredients.',
    image: PlaceHolderImages.find(img => img.id === 'product-1')?.imageUrl
  }
];

export const galleryItems = [
  {
    id: 'ba-1',
    category: 'Injectables',
    title: 'Lip Enhancement',
    description: 'Natural volume restoration with precision dermal fillers.',
    image: PlaceHolderImages.find(img => img.id === 'gallery-ba-1')?.imageUrl
  },
  {
    id: 'ba-2',
    category: 'Skin Treatments',
    title: 'Moxi Results',
    description: 'Visible improvement in skin tone and texture after 3 sessions.',
    image: PlaceHolderImages.find(img => img.id === 'gallery-ba-2')?.imageUrl
  }
];
