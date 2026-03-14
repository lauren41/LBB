
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Heart } from "lucide-react";
import BookingButton from "@/components/booking-button";
import { services, providers, galleryItems } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-lifestyle')?.imageUrl;
  const advisorImage = PlaceHolderImages.find(img => img.id === 'service-facial')?.imageUrl;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
        {heroImage && (
          <Image 
            src={heroImage}
            alt="Luxury Spa Environment"
            fill
            className="object-cover brightness-90"
            priority
            data-ai-hint="luxury medspa"
          />
        )}
        <div className="absolute inset-0 bg-brand-burgundy/10" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="bg-white/95 backdrop-blur-sm p-12 md:p-20 max-w-4xl mx-auto shadow-2xl border border-brand-gold/10 animate-fade-in">
            <h4 className="text-xs uppercase tracking-[0.4em] mb-8 text-brand-rose font-semibold">Where Luxury Meets Results</h4>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline mb-8 leading-[1.1] text-brand-burgundy">
              Curated Treatments.<br /><span className="italic font-normal">Radiant Results.</span>
            </h1>
            <p className="max-w-xl mx-auto text-base md:text-lg text-muted-foreground font-light mb-12 leading-relaxed">
              Elevated aesthetic care and bespoke wellness experiences in the heart of Sandy Springs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <BookingButton 
                label="Book Appointment" 
                className="w-full sm:w-auto bg-brand-gold hover:bg-brand-burgundy text-white px-12 py-8 text-sm" 
              />
              <Link 
                href="/services" 
                className="w-full sm:w-auto px-12 py-6 text-[11px] uppercase tracking-[0.2em] border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white transition-all font-bold"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-brand-cream">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Philosophy</span>
          <h2 className="text-4xl md:text-5xl font-headline mb-10 leading-tight">
            An elevated approach to clinical beauty, where every treatment plan is individually curated to achieve natural results.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-rose/10 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-brand-rose" />
              </div>
              <h3 className="font-headline text-xl mb-4">Luxury Experience</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Every detail of your visit is curated to provide a serene, high-end environment.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-headline text-xl mb-4">Clinical Excellence</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Advanced medical-grade treatments administered by expert aesthetic specialists.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-taupe/10 flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-brand-taupe" />
              </div>
              <h3 className="font-headline text-xl mb-4">Bespoke Results</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">No two faces are alike. We customize every plan to honor your unique beauty.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-4 block">Services</span>
              <h2 className="text-4xl md:text-6xl font-headline leading-tight">Curated Care for Every Concern</h2>
            </div>
            <Link href="/services" className="text-xs uppercase tracking-widest border-b border-brand-rose text-brand-rose hover:text-brand-burgundy transition-all pb-1 mb-2">
              View All Services
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service) => (
              <div key={service.id} className="group relative overflow-hidden bg-brand-cream border border-transparent hover:border-brand-gold/20 transition-all duration-500 shadow-sm hover:shadow-xl">
                <div className="relative h-80 w-full overflow-hidden">
                  {service.image && (
                    <Image 
                      src={service.image} 
                      alt={service.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-10">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-brand-rose font-medium block mb-3">{service.category}</span>
                  <h3 className="text-2xl font-headline mb-4">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mb-8 leading-relaxed">{service.description}</p>
                  <BookingButton label="Book Now" variant="outline" className="w-full border-brand-gold/30 hover:border-brand-gold" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Advisor CTA */}
      <section className="py-24 bg-brand-burgundy text-brand-cream overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-brand-gold text-xs uppercase tracking-[0.4em] font-medium mb-6 block">Personalized Planning</span>
            <h2 className="text-4xl md:text-6xl font-headline mb-8 leading-tight italic">Not sure where to begin?</h2>
            <p className="text-lg opacity-80 mb-10 font-light leading-relaxed">
              Use our AI-powered Treatment Advisor to receive custom recommendations based on your unique goals and skin concerns.
            </p>
            <Link 
              href="/ai-advisor" 
              className="inline-flex items-center gap-3 px-10 py-5 bg-brand-gold text-white uppercase text-xs tracking-[0.2em] font-medium hover:bg-white hover:text-brand-burgundy transition-all"
            >
              Start Advisor <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative h-[500px] w-full lg:-mr-32 border-[20px] border-white/5">
            {advisorImage && (
              <Image 
                src={advisorImage}
                alt="Luxury Facial"
                fill
                className="object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Meet Providers */}
      <section className="py-32 bg-brand-cream">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Team</span>
            <h2 className="text-4xl md:text-6xl font-headline mb-8 leading-tight">Elevated Expertise</h2>
            <p className="text-muted-foreground leading-relaxed">Led by Lauren Bays, our team of dedicated specialists is committed to providing the highest standard of aesthetic care.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {providers.map((provider) => (
              <div key={provider.id} className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left p-8 bg-white shadow-sm border border-brand-gold/10">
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

      {/* Before & After Gallery Preview */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 text-center">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Real Results</span>
          <h2 className="text-4xl md:text-6xl font-headline mb-16 leading-tight">The Art of Transformation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
            {galleryItems.map((item) => (
              <div key={item.id} className="relative group overflow-hidden bg-brand-cream">
                <div className="relative aspect-square">
                  {item.image && (
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill 
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-brand-burgundy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Link href="/gallery" className="px-8 py-4 bg-white text-brand-burgundy text-[10px] uppercase tracking-widest font-bold">
                      View Results
                    </Link>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-headline text-lg">{item.title}</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-2">{item.category}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/gallery" className="inline-block px-12 py-5 border border-brand-rose text-brand-rose uppercase text-xs tracking-[0.2em] font-medium hover:bg-brand-rose hover:text-white transition-all">
            Enter Full Gallery
          </Link>
        </div>
      </section>

      {/* Instagram / Social Feed Placeholder */}
      <section className="py-32 bg-brand-cream/50 border-y border-brand-gold/10 overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <Link href="https://instagram.com/laurenbaysbeauty" className="inline-flex items-center gap-3 text-brand-burgundy hover:text-brand-rose transition-colors mb-12">
            <InstagramIcon className="w-6 h-6" />
            <span className="text-xl font-headline tracking-wide italic">@laurenbaysbeauty</span>
          </Link>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="relative aspect-square bg-white border border-brand-gold/10 opacity-70 hover:opacity-100 transition-opacity cursor-pointer overflow-hidden">
                <Image 
                  src={`https://picsum.photos/seed/insta${i}/400/400`} 
                  alt={`Instagram Post ${i}`} 
                  fill 
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stay Connected CTA */}
      <section className="py-32 bg-brand-cream flex justify-center">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-headline mb-6 leading-tight">Elevate Your Skincare Journey</h2>
          <p className="text-lg text-muted-foreground mb-12 font-light">Join our exclusive mailing list for the latest treatments, events, and luxury skincare advice.</p>
          <Link href="/stay-connected" className="inline-block px-12 py-6 bg-brand-burgundy text-white uppercase text-xs tracking-[0.3em] font-medium hover:bg-brand-gold transition-all">
            Join Our Community
          </Link>
        </div>
      </section>
    </div>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}
