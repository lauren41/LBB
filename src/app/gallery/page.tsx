"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryItems } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const categories = ["All", "Injectables", "Skin Treatments", "Laser", "Facials"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="pt-40 pb-32 min-h-screen bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Results</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight">The Art of Transformation</h1>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Real transformations from our valued clients. We believe in enhancing natural beauty through subtle, clinical expertise.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "text-[10px] uppercase tracking-[0.3em] font-bold py-2 px-4 transition-all border-b-2",
                activeCategory === cat 
                  ? "text-brand-burgundy border-brand-gold" 
                  : "text-muted-foreground border-transparent hover:text-brand-rose"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <div className="group cursor-pointer bg-white overflow-hidden border border-brand-gold/10 hover:border-brand-gold/30 transition-all shadow-sm">
                  <div className="relative aspect-square overflow-hidden">
                    {item.image && (
                      <Image 
                        src={item.image} 
                        alt={item.title} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-brand-burgundy/10 group-hover:bg-brand-burgundy/0 transition-colors" />
                  </div>
                  <div className="p-8">
                    <span className="text-[10px] uppercase tracking-widest text-brand-rose font-medium block mb-2">{item.category}</span>
                    <h3 className="text-xl font-headline mb-3">{item.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed italic line-clamp-2">{item.description}</p>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
                <div className="relative aspect-square w-full">
                  {item.image && (
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill 
                      className="object-contain"
                    />
                  )}
                </div>
                <div className="bg-brand-cream/95 p-8 mt-4">
                  <h2 className="text-3xl font-headline mb-2">{item.title}</h2>
                  <p className="text-sm text-muted-foreground mb-6">{item.description}</p>
                  <p className="text-[10px] text-brand-burgundy/60 uppercase tracking-widest font-bold">
                    Disclaimer: Individual results may vary. A consultation is recommended to determine the most appropriate treatment plan.
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        <div className="mt-24 p-12 bg-brand-burgundy/5 border border-brand-gold/20 text-center max-w-4xl mx-auto">
          <p className="text-xs italic text-muted-foreground leading-relaxed">
            "Individual results may vary. A consultation with our experts is recommended to determine the most appropriate treatment plan for your unique needs and expectations."
          </p>
        </div>
      </div>
    </div>
  );
}
