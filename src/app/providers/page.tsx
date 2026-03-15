
import { providers } from "@/lib/data";
import BookingButton from "@/components/booking-button";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function ProvidersPage() {
  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6">
        {/* Restored Intro Paragraph with requested formatting */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Every member of our team is hand-selected for their clinical expertise and commitment to an elevated patient experience.
          </p>
          <p className="text-lg text-muted-foreground font-light leading-relaxed mt-2">
            We focus on subtle, natural results that leave you feeling refreshed and confident.
          </p>
        </div>

        <div className="space-y-32">
          {providers.map((provider, index) => (
            <div 
              key={provider.id} 
              className={cn(
                "flex flex-col lg:flex-row gap-16 items-center",
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              )}
            >
              <div className="relative w-full lg:w-2/5 aspect-[4/5] shadow-2xl group overflow-hidden">
                <Image 
                  src={provider.image || ""} 
                  alt={provider.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 border-[20px] border-white/10 pointer-events-none" />
              </div>
              
              <div className="flex-1 space-y-8">
                <div>
                  <h2 className="text-5xl font-headline mb-2">{provider.name}</h2>
                  <p className="text-brand-rose text-xs uppercase tracking-[0.4em] font-bold italic">{provider.title}</p>
                </div>
                
                <p className="text-lg leading-relaxed text-muted-foreground font-light">
                  {provider.bio}
                </p>

                <div className="pt-8">
                  <BookingButton label={`Book with ${provider.name.split(' ')[0]}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
