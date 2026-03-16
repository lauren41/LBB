
'use client';

import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Heart, Loader2 } from "lucide-react";
import BookingButton from "@/components/booking-button";
import { services as staticServices, providers as staticProviders, productLines as staticProducts } from "@/lib/data";
import { EditableImage } from "@/components/editable-image";
import { EditableText } from "@/components/editable-text";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

export default function Home() {
  const db = useFirestore();

  // Firestore Collections
  const providersRef = useMemoFirebase(() => db ? collection(db, 'providers') : null, [db]);
  const servicesRef = useMemoFirebase(() => db ? collection(db, 'services') : null, [db]);
  const productsRef = useMemoFirebase(() => db ? collection(db, 'products') : null, [db]);

  const { data: firestoreProviders } = useCollection(providersRef);
  const { data: firestoreServices } = useCollection(servicesRef);
  const { data: firestoreProducts } = useCollection(productsRef);

  const displayProviders = firestoreProviders && firestoreProviders.length > 0 ? firestoreProviders : staticProviders;
  const displayServices = firestoreServices && firestoreServices.length > 0 ? firestoreServices : staticServices;
  const displayProducts = firestoreProducts && firestoreProducts.length > 0 ? firestoreProducts : staticProducts;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[900px] pt-[700px] pb-24 flex flex-col items-center justify-center bg-brand-cream border-b border-brand-gold/10 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto animate-fade-in space-y-12">
            <h1 className="text-xl md:text-2xl lg:text-3xl font-headline leading-[1.4] text-brand-navy italic tracking-tight text-center max-w-3xl mx-auto">
              An elevated approach to clinical beauty, where every treatment plan is individually curated to achieve natural results.
            </h1>
          </div>
        </div>

        <div className="container mx-auto px-6 mt-20 max-w-5xl relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-rose/10 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-brand-rose" />
              </div>
              <h3 className="font-headline text-xl mb-4">Luxury Experience</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[250px]">Every detail of your visit is curated to provide a serene, high-end environment.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-headline text-xl mb-4">Clinical Excellence</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[250px]">Advanced medical-grade treatments administered by expert specialists.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-taupe/10 flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-brand-taupe" />
              </div>
              <h3 className="font-headline text-xl mb-4">Curated Results</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[250px]">No two faces are alike. We customize every plan to honor your unique beauty.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Providers Section */}
      <section className="py-32 bg-brand-cream">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Team</span>
            <h2 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">Elevated Expertise</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {displayProviders.slice(0, 3).map((provider) => (
              <div key={provider.id} className="flex flex-col gap-6 p-8 bg-white shadow-sm border border-brand-rose">
                <div className="relative w-full aspect-[4/5] flex-shrink-0">
                  <EditableImage 
                    collectionName="providers"
                    docId={provider.id}
                    fieldName="headshotURL"
                    fallbackUrl={provider.image || provider.headshotURL || ""}
                    alt={provider.name} 
                    fill 
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <EditableText 
                    collectionName="providers"
                    docId={provider.id}
                    fieldName="name"
                    fallbackValue={provider.name}
                    tag="h3"
                    className="text-2xl font-headline mb-1"
                  />
                  <EditableText 
                    collectionName="providers"
                    docId={provider.id}
                    fieldName="title"
                    fallbackValue={provider.title}
                    tag="p"
                    className="text-xs uppercase tracking-widest text-brand-rose font-medium mb-4"
                  />
                  <EditableText 
                    collectionName="providers"
                    docId={provider.id}
                    fieldName="bio"
                    fallbackValue={provider.bio}
                    tag="p"
                    multiline
                    className="text-sm text-muted-foreground mb-6 leading-relaxed line-clamp-3 font-light"
                  />
                  <Link href="/providers" className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:text-brand-gold mt-auto">
                    View Full Bio <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Treatments Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Services</span>
            <h2 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">Curated Treatments</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto mb-16">
            {displayServices.slice(0, 3).map((service) => (
              <div key={service.id} className="group flex flex-col items-center text-center p-8 bg-brand-cream/30 border border-brand-rose hover:border-brand-rose/60 transition-all duration-500">
                <div className="relative w-full aspect-square mb-8 overflow-hidden shadow-lg">
                  <EditableImage 
                    collectionName="services"
                    docId={service.id}
                    fieldName="imageURL"
                    fallbackUrl={service.image || service.imageURL || ""}
                    alt={service.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <EditableText 
                  collectionName="services"
                  docId={service.id}
                  fieldName="title"
                  fallbackValue={service.title}
                  tag="h3"
                  className="text-xl font-headline mb-2 text-brand-navy"
                />
                <EditableText 
                  collectionName="services"
                  docId={service.id}
                  fieldName="price"
                  fallbackValue={service.price}
                  tag="span"
                  className="text-[10px] uppercase tracking-widest text-brand-gold font-bold mb-4"
                />
                <EditableText 
                  collectionName="services"
                  docId={service.id}
                  fieldName="description"
                  fallbackValue={service.description}
                  tag="p"
                  multiline
                  className="text-sm text-muted-foreground mb-8 leading-relaxed line-clamp-2 font-light"
                />
                <Link href="/services" className="text-[10px] uppercase tracking-widest font-bold text-brand-rose hover:text-brand-navy flex items-center gap-2 transition-colors">
                  Explore Treatment <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/services" className="inline-block px-12 py-5 border border-brand-navy text-brand-navy uppercase text-xs tracking-[0.2em] font-medium hover:bg-brand-navy hover:text-white transition-all">
              View All Treatments
            </Link>
          </div>
        </div>
      </section>

      {/* Product Lines Section */}
      <section className="py-32 bg-brand-cream/30 border-t border-brand-gold/10">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Partners</span>
            <h2 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">Medical-Grade Skincare</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {displayProducts.slice(0, 3).map((line) => (
              <div key={line.id} className="bg-white group overflow-hidden border border-brand-rose hover:shadow-xl transition-all duration-500">
                <div className="relative aspect-square overflow-hidden bg-brand-cream/50 p-8">
                  <EditableImage 
                    collectionName="products"
                    docId={line.id}
                    fieldName="imageURL"
                    fallbackUrl={line.image || line.imageURL || ""}
                    alt={line.name} 
                    fill 
                    className="object-contain p-8 group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 text-center">
                  <EditableText 
                    collectionName="products"
                    docId={line.id}
                    fieldName="name"
                    fallbackValue={line.name}
                    tag="h3"
                    className="text-xl font-headline mb-4"
                  />
                  <EditableText 
                    collectionName="products"
                    docId={line.id}
                    fieldName="description"
                    fallbackValue={line.description}
                    tag="p"
                    multiline
                    className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-2 font-light"
                  />
                  <Link 
                    href="/products" 
                    className="text-[10px] uppercase tracking-widest font-bold text-brand-gold hover:text-brand-navy transition-all flex items-center justify-center gap-2"
                  >
                    Learn More <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/products" className="inline-block px-12 py-5 border border-brand-navy text-brand-navy uppercase text-xs tracking-[0.2em] font-medium hover:bg-brand-navy hover:text-white transition-all">
              Explore Our Product Lines
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-32 bg-brand-cream/50 flex justify-center border-t border-brand-gold/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-headline mb-6 leading-tight text-brand-navy">Elevate Your Skincare Journey</h2>
          <p className="text-lg text-muted-foreground mb-12 font-light">Join our exclusive mailing list for the latest treatments, events, and luxury skincare advice.</p>
          <Link href="/stay-connected" className="inline-block px-12 py-6 bg-brand-navy text-white uppercase text-xs tracking-[0.3em] font-medium hover:bg-brand-gold transition-all">
            Join Our Community
          </Link>
        </div>
      </section>
    </div>
  );
}
