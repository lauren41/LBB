import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Heart } from "lucide-react";
import BookingButton from "@/components/booking-button";
import { services, providers, galleryItems } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section - Philosophy Focus */}
      <section className="relative min-h-[600px] pt-72 pb-24 flex flex-col items-center justify-center bg-brand-cream border-b border-brand-gold/10 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto animate-fade-in space-y-12">
            <div className="space-y-6">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-headline leading-[1.4] text-brand-navy italic tracking-tight text-center max-w-3xl mx-auto">
                An elevated approach to clinical beauty, where every treatment plan is individually curated to achieve natural results.
              </h1>
            </div>
          </div>
        </div>

        {/* Value Props Integrated into Hero Flow */}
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

        {/* Quote Box - Now Under Values */}
        <div className="container mx-auto px-6 mt-20 relative z-10 text-center">
          <div className="p-8 border-l-2 border-brand-gold bg-white italic font-headline text-xl text-brand-navy leading-relaxed max-w-2xl mx-auto shadow-sm">
            "True beauty isn't about perfection; it's about the confidence that comes from feeling your best in your own skin."
          </div>
        </div>
      </section>

      {/* Meet Providers Preview */}
      <section className="py-32 bg-brand-cream">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Team</span>
            <h2 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">Elevated Expertise</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {providers.map((provider) => (
              <div key={provider.id} className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left p-8 bg-white shadow-sm border border-brand-rose/30">
                <div className="relative w-48 h-64 flex-shrink-0">
                  {provider.image && (
                    <Image 
                      src={provider.image} 
                      alt={provider.name} 
                      fill 
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex flex-col justify-center h-full">
                  <h3 className="text-2xl font-headline mb-1">{provider.name}</h3>
                  <p className="text-xs uppercase tracking-widest text-brand-rose font-medium mb-4">{provider.title}</p>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed line-clamp-3">{provider.bio}</p>
                  <Link href="/providers" className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:text-brand-gold">
                    View Full Bio <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Treatments Preview */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Services</span>
            <h2 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">Curated Treatments</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto mb-16">
            {services.slice(0, 3).map((service) => (
              <div key={service.id} className="group flex flex-col items-center text-center p-8 bg-brand-cream/30 border border-brand-rose/30 hover:border-brand-rose/60 transition-all duration-500">
                <div className="relative w-full aspect-square mb-8 overflow-hidden shadow-lg">
                  {service.image && (
                    <Image 
                      src={service.image} 
                      alt={service.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <h3 className="text-xl font-headline mb-4 text-brand-navy">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-8 leading-relaxed line-clamp-2 font-light">{service.description}</p>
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

      {/* Before & After Gallery Preview */}
      <section className="py-32 bg-brand-cream/50">
        <div className="container mx-auto px-6 text-center">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Real Results</span>
          <h2 className="text-4xl md:text-6xl font-headline mb-16 leading-tight text-brand-navy">The Art of Transformation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
            {galleryItems.map((item) => (
              <div key={item.id} className="relative group overflow-hidden bg-white shadow-xl border border-brand-rose/30">
                <div className="relative aspect-square md:aspect-[16/10]">
                  {item.image && (
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill 
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Link href="/gallery" className="px-8 py-4 bg-white text-brand-navy text-[10px] uppercase tracking-widest font-bold">
                      View Results
                    </Link>
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="font-headline text-2xl mb-2">{item.title}</h4>
                  <p className="text-[10px] text-brand-rose uppercase tracking-widest font-bold">{item.category}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/gallery" className="inline-block px-12 py-5 border border-brand-rose text-brand-rose uppercase text-xs tracking-[0.2em] font-medium hover:bg-brand-rose hover:text-white transition-all">
            Enter Full Gallery
          </Link>
        </div>
      </section>

      {/* Stay Connected CTA */}
      <section className="py-32 bg-white flex justify-center border-t border-brand-gold/10">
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
