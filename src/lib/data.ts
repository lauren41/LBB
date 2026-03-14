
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
    title: 'Founder / Aesthetician / Laser Practitioner',
    bio: 'With over a decade of experience in medical aesthetics, Lauren specializes in natural-looking rejuvenation and personalized skincare plans.',
    specialties: ['Injectables', 'Skin Rejuvenation', 'Clinical Strategy'],
    image: PlaceHolderImages.find(img => img.id === 'provider-1')?.imageUrl
  },
  {
    id: 'stefanie-williamson',
    name: 'Stefanie Williamson',
    title: 'Aesthetician / Laser Practitioner',
    bio: 'Stefanie is passionate about transformative skin treatments and medical-grade skincare that delivers lasting results.',
    specialties: ['Laser Treatments', 'Facials', 'Chemical Peels'],
    image: PlaceHolderImages.find(img => img.id === 'provider-2')?.imageUrl
  },
  {
    id: 'maegan-key',
    name: 'Maegan Key',
    title: 'Aesthetician / Laser Practitioner',
    bio: 'Maegan is an expert Aesthetician and Laser Practitioner dedicated to delivering exceptional results through customized skin treatments and advanced clinical protocols.',
    specialties: ['Laser Treatments', 'Advanced Skincare'],
    image: PlaceHolderImages.find(img => img.id === 'provider-maegan')?.imageUrl
  }
];

export const productLines = [
  {
    id: 'skinbetter',
    name: 'skinbetter Science',
    description: 'Award-winning clinical skincare featuring revolutionary technology designed to deliver visible results through a rigorous approach to skin science.',
    image: PlaceHolderImages.find(img => img.id === 'brand-skinbetter')?.imageUrl
  },
  {
    id: 'epicutis',
    name: 'Epicutis',
    description: 'Clean, medical-grade luxury skincare that uses patented ingredients to promote skin health and provide exceptional post-procedure recovery.',
    image: PlaceHolderImages.find(img => img.id === 'brand-epicutis')?.imageUrl
  },
  {
    id: 'hydrinity',
    name: 'Hydrinity',
    description: 'Accelerated skin science focusing on profound hydration and rejuvenation using high-performance injectable-grade hyaluronic acid.',
    image: PlaceHolderImages.find(img => img.id === 'brand-hydrinity')?.imageUrl
  },
  {
    id: 'revision',
    name: 'Revision Skincare',
    description: 'Professional-grade products formulated to provide visible results while maintaining long-term skin health through unique, clinically-proven ingredients.',
    image: PlaceHolderImages.find(img => img.id === 'brand-revision')?.imageUrl
  },
  {
    id: 'obagi',
    name: 'Obagi',
    description: 'A global leader in skin health with a portfolio of products designed to minimize the appearance of premature skin aging and hyperpigmentation.',
    image: PlaceHolderImages.find(img => img.id === 'brand-obagi')?.imageUrl
  },
  {
    id: 'plated',
    name: 'Plated',
    description: 'Cutting-edge exosome technology designed to revitalize skin appearance and support natural renewal for a more youthful complexion.',
    image: PlaceHolderImages.find(img => img.id === 'brand-plated')?.imageUrl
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
