
import { providers } from "@/lib/data";
import BookingButton from "@/components/booking-button";
import Image from "next/image";

export default function ProvidersPage() {
  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Experts</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight">Elevated Expertise</h1>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Our team of dedicated aesthetic specialists is committed to safety, education, and providing the highest standard of personalized care.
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

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
