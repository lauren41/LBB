import { services } from "@/lib/data";
import BookingButton from "@/components/booking-button";
import Image from "next/image";
import { Check } from "lucide-react";
import { EditableImage } from "@/components/editable-image";
import { EditableText } from "@/components/editable-text";

export default function ServicesPage() {
  const categoryOrder = ['Facials', 'Lips & Brows', 'Chemical Peels', 'Microneedling', 'Lasers', 'Radio-Frequency'];
  
  const categories = categoryOrder.filter(cat => 
    services.some(s => s.category === cat)
  );

  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">
            Curated Treatments
          </h1>
        </div>

        <div className="space-y-32">
          {categories.map((category) => (
            <div key={category} className="space-y-12">
              <div className="flex items-center gap-6">
                <h2 className="text-3xl md:text-4xl font-headline italic text-brand-navy">{category}</h2>
                <div className="h-px flex-1 bg-brand-gold/30" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {services.filter(s => s.category === category).map((service) => (
                  <div key={service.id} className="flex flex-col md:flex-row gap-8 bg-white p-8 shadow-sm border border-brand-rose group hover:shadow-xl transition-all duration-500">
                    <div className="relative w-full md:w-48 aspect-square flex-shrink-0 overflow-hidden">
                      <EditableImage 
                        collectionName="services"
                        docId={service.id}
                        fieldName="imageURL"
                        fallbackUrl={service.image || ""}
                        alt={service.title} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-col mb-4">
                          <EditableText 
                            collectionName="services"
                            docId={service.id}
                            fieldName="title"
                            fallbackValue={service.title}
                            tag="h3"
                            className="text-2xl font-headline text-brand-navy"
                          />
                          <EditableText 
                            collectionName="services"
                            docId={service.id}
                            fieldName="price"
                            fallbackValue={service.price}
                            tag="span"
                            className="text-[10px] uppercase tracking-widest font-bold text-brand-gold mt-1"
                          />
                        </div>
                        <EditableText 
                          collectionName="services"
                          docId={service.id}
                          fieldName="description"
                          fallbackValue={service.description}
                          tag="p"
                          multiline
                          className="text-sm text-muted-foreground leading-relaxed mb-6"
                        />
                        <ul className="space-y-2 mb-8">
                          {service.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-center text-[10px] uppercase tracking-widest font-bold text-brand-rose/80">
                              <Check className="w-3 h-3 mr-2 text-brand-gold" /> {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <BookingButton size="sm" label="Book This Treatment" className="w-full md:w-auto self-start" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 p-16 bg-brand-navy text-white text-center rounded-none relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <h2 className="text-9xl font-headline rotate-12">LB</h2>
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-headline mb-6">Not sure which treatment is right for you?</h2>
            <p className="text-lg opacity-80 mb-10 font-light leading-relaxed">
              Schedule an Initial Consultation to discuss your goals with our aesthetic specialists.
            </p>
            <BookingButton label="Schedule Consultation" className="bg-brand-gold text-white hover:bg-white hover:text-brand-navy" />
          </div>
        </div>
      </div>
    </div>
  );
}
