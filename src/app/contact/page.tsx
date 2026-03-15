
import { MapPin, Phone, Mail, Instagram, Clock } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import BookingButton from "@/components/booking-button";

export default function ContactPage() {
  const teamPhoto = PlaceHolderImages.find(img => img.id === 'team-photo-contact')?.imageUrl;

  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Visit Us</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight">Begin Your Transformation</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info Side */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-4 md:p-5 bg-white shadow-sm border border-brand-gold/10">
                <MapPin className="w-6 h-6 text-brand-rose mb-4" />
                <h3 className="text-xs uppercase tracking-widest font-bold mb-4">Location</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  4840 Roswell Rd NE<br />
                  E-250<br />
                  Atlanta, GA 30342
                </p>
              </div>
              <div className="p-4 md:p-5 bg-white shadow-sm border border-brand-gold/10">
                <Phone className="w-6 h-6 text-brand-gold mb-4" />
                <h3 className="text-xs uppercase tracking-widest font-bold mb-4">Call or Text</h3>
                <p className="text-sm leading-relaxed text-muted-foreground whitespace-nowrap">
                  Call: 678.929.0889<br />
                  Text: 678.929.9090
                </p>
              </div>
              <div className="p-4 md:p-5 bg-white shadow-sm border border-brand-gold/10 overflow-hidden">
                <Mail className="w-6 h-6 text-brand-taupe mb-4" />
                <h3 className="text-xs uppercase tracking-widest font-bold mb-4">Email</h3>
                <p className="text-[12px] leading-relaxed text-muted-foreground break-all" title="info@laurenbaysbeauty.com">
                  info@laurenbaysbeauty.com
                </p>
              </div>
              <div className="p-4 md:p-5 bg-white shadow-sm border border-brand-gold/10">
                <Clock className="w-6 h-6 text-brand-navy mb-4" />
                <h3 className="text-xs uppercase tracking-widest font-bold mb-4">Hours</h3>
                <p className="text-sm leading-relaxed text-muted-foreground whitespace-nowrap">
                  Mon - Thu: 9am - 5pm<br />
                  Fri: 9am - 3pm
                </p>
              </div>
            </div>

            <div className="p-10 bg-brand-navy text-brand-cream">
              <h3 className="text-2xl font-headline mb-6 italic">Ready to Start your Transformation?</h3>
              <p className="text-sm opacity-80 mb-8 leading-relaxed">
                Book your consultation or treatment directly through our secure online booking system.
              </p>
              <BookingButton className="w-full bg-brand-gold text-white hover:bg-white hover:text-brand-navy" />
            </div>

            <div className="flex items-center justify-between p-6 bg-white border border-brand-gold/10">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-brand-rose/10 rounded-full">
                  <Instagram className="w-5 h-5 text-brand-rose" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Follow our journey</p>
                  <a 
                    href="https://instagram.com/laurenbaysbeauty" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm font-headline italic text-brand-navy hover:text-brand-rose transition-colors"
                  >
                    @laurenbaysbeauty
                  </a>
                </div>
              </div>
              <div className="h-px w-20 bg-brand-gold/20" />
            </div>
          </div>

          {/* Map area with Team Photo Background */}
          <div className="relative h-[600px] bg-brand-gold/5 overflow-hidden shadow-2xl border border-brand-gold/20">
            {/* Visual background using the uploaded team photo */}
            {teamPhoto && (
              <Image 
                src={teamPhoto}
                alt="Lauren Bays Beauty Team"
                fill
                className="object-cover opacity-60"
              />
            )}
            {/* Map Placeholder Overlay */}
            <div className="absolute inset-0 z-10 bg-brand-navy/10 backdrop-blur-[1px] flex items-center justify-center">
              <div className="p-8 bg-white/95 shadow-2xl text-center max-w-xs border border-brand-gold/20">
                <MapPin className="w-10 h-10 text-brand-gold mx-auto mb-4" />
                <p className="text-xs uppercase tracking-widest font-bold mb-2">Lauren Bays Beauty</p>
                <p className="text-xs text-muted-foreground">4840 Roswell Rd NE, E-250, Atlanta</p>
                <a 
                  href="https://maps.google.com/?q=4840+Roswell+Rd+NE+E-250,+Atlanta,+GA+30342" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-[10px] uppercase tracking-widest font-bold border-b border-brand-gold text-brand-gold hover:text-brand-rose hover:border-brand-rose transition-all"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
