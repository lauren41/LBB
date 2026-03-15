
"use client";

import Image from "next/image";
import { galleryItems } from "@/lib/data";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export default function GalleryPage() {
  return (
    <div className="pt-40 pb-32 min-h-screen bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Results</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight">The Art of Transformation</h1>
        </div>

        {/* Results Grid - Simplified without filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {galleryItems.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <div className="group cursor-pointer bg-white overflow-hidden border border-brand-rose hover:border-brand-rose/60 transition-all shadow-lg">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    {item.image && (
                      <Image 
                        src={item.image} 
                        alt={item.title} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-brand-navy/80 hover:bg-brand-navy text-white rounded-none px-4 py-1 uppercase tracking-widest text-[8px] border-none">
                        Before & After
                      </Badge>
                    </div>
                    <div className="absolute inset-0 bg-brand-navy/5 group-hover:bg-transparent transition-colors" />
                  </div>
                  <div className="p-8 text-center bg-white border-t border-brand-gold/10">
                    <span className="text-[10px] uppercase tracking-widest text-brand-rose font-bold block mb-2">{item.category}</span>
                    <h3 className="text-2xl font-headline mb-4 text-brand-navy">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed italic font-light">{item.description}</p>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-5xl p-0 bg-transparent border-none">
                <div className="relative aspect-[16/9] w-full bg-black">
                  {item.image && (
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill 
                      className="object-contain"
                    />
                  )}
                </div>
                <div className="bg-brand-cream/95 p-10 mt-4 border-l-4 border-brand-gold">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-brand-rose font-bold block mb-1">{item.category}</span>
                      <h2 className="text-3xl font-headline text-brand-navy">{item.title}</h2>
                    </div>
                    <p className="text-sm text-muted-foreground max-w-md italic font-light">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-brand-gold/20">
                    <p className="text-[9px] text-brand-navy/60 uppercase tracking-widest font-bold">
                      Disclaimer: Individual results may vary. A consultation is recommended to determine the most appropriate treatment plan for your unique needs.
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        <div className="mt-24 p-12 bg-brand-navy/5 border border-brand-gold/20 text-center max-w-4xl mx-auto">
          <p className="text-xs italic text-muted-foreground leading-relaxed font-light">
            "Every face is unique. Our clinical expertise ensures your results are as natural as they are beautiful."
          </p>
        </div>
      </div>
    </div>
  );
}
