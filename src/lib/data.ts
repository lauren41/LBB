import { PlaceHolderImages } from './placeholder-images';

export const services = [
  {
    id: 'platinum-hydrafacial',
    category: 'Facials',
    title: 'Platinum Hydrafacial',
    price: 'Starting at $325',
    description: 'The ultimate Hydrafacial experience. Includes detoxification via lymphatic drainage, deep cleansing, and personalized boosters to target specific concerns.',
    benefits: ['Lymphatic Drainage', 'Custom Booster', 'LED Light Therapy'],
    image: PlaceHolderImages.find(img => img.id === 'service-hydrafacial')?.imageUrl
  },
  {
    id: 'deluxe-hydrafacial',
    category: 'Facials',
    title: 'Deluxe Hydrafacial',
    price: 'Starting at $275',
    description: 'An invigorating treatment that includes all the essentials of the Signature Hydrafacial while addressing specific skin concerns through specialized boosters.',
    benefits: ['Custom Booster', 'LED Light Therapy', 'Deep Hydration'],
    image: PlaceHolderImages.find(img => img.id === 'service-hydrafacial')?.imageUrl
  },
  {
    id: 'custom-facial',
    category: 'Facials',
    title: 'Custom Clinical Facial',
    price: 'Starting at $150',
    description: 'A bespoke treatment tailored specifically to your skin’s needs. Blends clinical expertise with an elevated wellness experience for immediate radiance.',
    benefits: ['Bespoke Approach', 'Expert Analysis', 'Restorative'],
    image: PlaceHolderImages.find(img => img.id === 'service-facial')?.imageUrl
  },
  {
    id: 'lip-blushing',
    category: 'Lips',
    title: 'Lip Blushing',
    price: 'Starting at $600',
    description: 'A semi-permanent cosmetic tattoo that enhances the natural color and shape of your lips, providing a soft, tinted appearance and defining the vermillion border.',
    benefits: ['Enhanced Color', 'Defined Shape', 'Long-lasting Result'],
    image: PlaceHolderImages.find(img => img.id === 'service-lips')?.imageUrl
  },
  {
    id: 'custom-brows',
    category: 'Brows',
    title: 'Custom Brow Design',
    price: 'Starting at $550',
    description: 'A bespoke brow shaping and design service tailored to your unique facial features. Includes precision mapping and custom color blending.',
    benefits: ['Precision Mapping', 'Bespoke Shaping', 'Expert Color Match'],
    image: PlaceHolderImages.find(img => img.id === 'gallery-ba-2')?.imageUrl
  },
  {
    id: 'ombre-brows',
    category: 'Brows',
    title: 'Ombre Powder Brows',
    price: 'Starting at $650',
    description: 'A semi-permanent brow technique that creates a soft, misty, powdered effect similar to wearing brow makeup. Ideal for all skin types.',
    benefits: ['Defined Brows', 'Soft Makeup Look', 'Smudge-proof'],
    image: PlaceHolderImages.find(img => img.id === 'gallery-ba-2')?.imageUrl
  },
  {
    id: 'vi-peel',
    category: 'Chemical Peels',
    title: 'VI Peel®',
    price: 'Starting at $300',
    description: 'A medium-depth chemical peel that penetrates the dermis to address fine lines, wrinkles, acne, and hyperpigmentation with minimal downtime.',
    benefits: ['Corrects Pigment', 'Smooths Texture', 'Anti-Aging'],
    image: PlaceHolderImages.find(img => img.id === 'service-facial')?.imageUrl
  },
  {
    id: 'biorepeel',
    category: 'Chemical Peels',
    title: 'BioRePeel Blue',
    price: 'Starting at $250',
    description: 'An innovative, biphasic peel that provides bio-stimulation and revitalization without the traditional peeling downtime. Perfect for instant luminosity.',
    benefits: ['No Downtime', 'Instant Glow', 'Improved Texture'],
    image: PlaceHolderImages.find(img => img.id === 'service-facial')?.imageUrl
  },
  {
    id: 'skinpen',
    category: 'Microneedling',
    title: 'SkinPen® Microneedling',
    price: 'Starting at $350',
    description: 'The first FDA-cleared microneedling device to treat acne scars and fine lines by stimulating natural collagen production.',
    benefits: ['Collagen Induction', 'Scar Reduction', 'Safe for All Tones'],
    image: PlaceHolderImages.find(img => img.id === 'service-microneedling')?.imageUrl
  },
  {
    id: 'bbl-hero',
    category: 'Lasers',
    title: 'BBL® HERO™',
    price: 'Starting at $450',
    description: 'The world’s most powerful IPL device. Effectively treats pigment, sun damage, and redness with unmatched speed and comfort.',
    benefits: ['Evens Skin Tone', 'Reduces Redness', 'Full Body Capability'],
    image: PlaceHolderImages.find(img => img.id === 'service-laser')?.imageUrl
  },
  {
    id: 'moxi',
    category: 'Lasers',
    title: 'MOXI™ Laser',
    price: 'Starting at $600',
    description: 'A gentle but powerful fractionated laser designed to improve skin texture and correct initial signs of sun damage. Suitable for all skin types year-round.',
    benefits: ['Refines Texture', 'Brightens Tone', 'Low Downtime'],
    image: PlaceHolderImages.find(img => img.id === 'service-laser')?.imageUrl
  },
  {
    id: 'consultation',
    category: 'Consultations',
    title: 'Initial Consultation',
    price: '$50 (Credited)',
    description: 'A comprehensive skin analysis and treatment roadmap tailored to your unique aesthetic goals and concerns. No image required.',
    benefits: ['Expert Analysis', 'Customized Plan', 'Clinical Strategy'],
    image: null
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
    image: 'https://myhoustonsurgeons.com/wp-content/uploads/2023/10/skinbetter-products.webp'
  },
  {
    id: 'jan-marini',
    name: 'Jan Marini Skin Research',
    description: 'Clinically-validated skincare solutions that transform the skin through a rigorous multi-step approach, targeting aging, redness, and texture with award-winning efficacy.',
    image: 'https://picsum.photos/seed/jan-marini-skincare/800/800'
  },
  {
    id: 'anfisa',
    name: 'ANFISA Skin',
    description: 'High-performance botanical skincare that bridges the gap between luxury wellness and clinical results, featuring nutrient-rich formulations designed to restore the skin\'s natural radiance.',
    image: 'https://anfisa-skin.myprosandcons.com/wp-content/uploads/2023/07/Anfisa-Skin-Lilou-Regenerative-Balm-2.jpg'
  },
  {
    id: 'epicutis',
    name: 'Epicutis',
    description: 'Clean, medical-grade luxury skincare that uses patented ingredients to promote skin health and provide exceptional post-procedure recovery.',
    image: 'https://facelogicupland.com/wp-content/uploads/2021/07/epicutis-2.jpg'
  },
  {
    id: 'hydrinity',
    name: 'Hydrinity',
    description: 'Accelerated skin science focusing on profound hydration and rejuvenation using high-performance injectable-grade hyaluronic acid.',
    image: 'https://www.dermacaredirect.com/media/catalog/category/Hydrinity_brand_2.jpg'
  },
  {
    id: 'revision',
    name: 'Revision Skincare',
    description: 'Professional-grade products formulated to provide visible results while maintaining long-term skin health through unique, clinically-proven ingredients.',
    image: 'https://www.revitalizeuspa.com/wp-content/uploads/2022/07/Intellishade-Matte-3-1.jpg'
  },
  {
    id: 'obagi',
    name: 'Obagi Medical Skincare',
    description: 'A global leader in skin health with a portfolio of products designed to minimize the appearance of premature skin aging and hyperpigmentation.',
    image: 'https://www.drmarkcraig.com/wp-content/uploads/2025/03/Accent_Skincare-Program-Featured-Image.jpg'
  },
  {
    id: 'plated',
    name: 'Plated Skin Science',
    description: 'Cutting-edge exosome technology designed to revitalize skin appearance and support natural renewal for a more youthful complexion.',
    image: 'https://platedskinscience.com/cdn/shop/files/preview_images/f593fcd261c04ae0854dc7e796e40b88.thumbnail.0000000000_740x.jpg?v=1763149654'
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
