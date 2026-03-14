import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import BookingButton from "@/components/booking-button";

export default function AboutPage() {
  const providerImage = PlaceHolderImages.find(img => img.id === 'provider-1')?.imageUrl;

  return (
    <div className="pt-40 pb-32 bg-brand-cream/20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Story</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight">Where Luxury Meets Results</h1>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Lauren Bays Beauty was born from a vision to create an aesthetic destination that feels like a sanctuary while delivering medical-grade results.
          </p>
        </div>

        {/* Narrative Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
          <div className="relative h-[700px] w-full group">
            {providerImage && (
              <Image 
                src={providerImage}
                alt="Lauren Bays"
                fill
                className="object-cover shadow-2xl transition-transform duration-700 group-hover:scale-105"
              />
            )}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border-[30px] border-brand-gold/10 pointer-events-none hidden md:block" />
          </div>
          <div className="space-y-10">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-headline leading-tight italic text-brand-burgundy">The Lauren Bays Philosophy</h2>
              <p className="text-lg leading-relaxed text-muted-foreground font-light">
                We believe that aesthetics is as much an art as it is a science. Our approach is never about changing who you are, but about refining your natural features to reflect how you feel inside.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground font-light">
                Every member of our team is hand-selected not just for their clinical expertise, but for their commitment to an elevated patient experience. We focus on subtle, natural results that leave people wondering why you look so refreshed.
              </p>
            </div>
            <div className="p-8 border-l-2 border-brand-gold bg-white italic font-headline text-xl text-brand-burgundy leading-relaxed">
              "True beauty isn't about perfection; it's about the confidence that comes from feeling your best in your own skin."
              <span className="block mt-4 not-italic text-[10px] uppercase tracking-widest font-bold text-brand-rose">— Lauren Bays, Founder</span>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center py-20 border-y border-brand-gold/10">
          <div className="space-y-4">
            <h3 className="text-xl font-headline italic">Precision</h3>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">Detailed analysis and precise application for optimal results.</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-headline italic">Purity</h3>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">Only the highest quality products and advanced technology.</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-headline italic">Presence</h3>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">A serene environment designed for your absolute comfort.</p>
          </div>
        </div>

        <div className="mt-40 p-20 bg-brand-burgundy text-white text-center">
          <h2 className="text-4xl md:text-5xl font-headline mb-8 italic">Join us in Sandy Springs.</h2>
          <p className="text-lg opacity-80 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
            Experience the difference of an elevated aesthetic studio. Your journey to radiant confidence begins here.
          </p>
          <BookingButton label="Schedule Your Experience" className="bg-brand-gold text-white hover:bg-white hover:text-brand-burgundy" />
        </div>
      </div>
    </div>
  );
}
