
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import BookingButton from "@/components/booking-button";
import { ArrowRight, Sparkles, Check } from "lucide-react";

export default function PackagesPage() {
  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Curation</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight">Curated Packages</h1>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Discover treatment combinations tailored to your specific aesthetic goals, offering enhanced results and bundled value.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[600px] shadow-2xl">
            <Image 
              src={PlaceHolderImages.find(img => img.id === 'service-facial')?.imageUrl || ""}
              alt="Luxury Treatment Experience"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 border-[30px] border-brand-cream/20 pointer-events-none" />
          </div>

          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl font-headline leading-tight italic text-brand-burgundy">Your Path to Perfection</h2>
              <p className="text-lg leading-relaxed text-muted-foreground font-light">
                Our packages are designed to provide comprehensive care for concerns such as aging, texture, and volume. By combining modalities, we can achieve more profound transformations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              <div className="p-8 bg-white border-l-4 border-brand-gold shadow-sm">
                <h3 className="text-xl font-headline mb-2">The Radiant Glow Package</h3>
                <p className="text-sm text-muted-foreground mb-4 font-light">Our signature pairing for skin brightness and texture.</p>
                <div className="flex items-center text-[10px] uppercase tracking-widest font-bold text-brand-rose">
                  <Sparkles className="w-3 h-3 mr-2" /> MOXI + BBL Hero
                </div>
              </div>
              <div className="p-8 bg-white border-l-4 border-brand-gold shadow-sm">
                <h3 className="text-xl font-headline mb-2">The Refinement Suite</h3>
                <p className="text-sm text-muted-foreground mb-4 font-light">Precision neurotoxins and premium dermal fillers for subtle sculpting.</p>
                <div className="flex items-center text-[10px] uppercase tracking-widest font-bold text-brand-rose">
                  <Sparkles className="w-3 h-3 mr-2" /> Full Face Restoration
                </div>
              </div>
            </div>

            <div className="p-10 bg-brand-burgundy text-brand-cream space-y-8">
              <h3 className="text-2xl font-headline italic">How to Book</h3>
              <p className="text-sm opacity-80 leading-relaxed font-light">
                All currently active packages can be viewed and reserved through our online booking portal. Selecting a package ensures your provider can dedicate the necessary time for multiple treatments in a single visit.
              </p>
              <BookingButton label="View Packages & Book" className="bg-brand-gold text-white hover:bg-white hover:text-brand-burgundy w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
