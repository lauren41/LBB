"use client";

import Image from "next/image";
import { galleryItems } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { EditableImage } from "@/components/editable-image";
import { EditableText } from "@/components/editable-text";

export default function GalleryPage() {
  return (
    <div className="pt-40 pb-32 min-h-screen bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Results</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">The Art of Transformation</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {galleryItems.map((item) => (
            <div key={item.id} className="bg-white overflow-hidden border border-brand-rose shadow-lg">
              <div className="relative aspect-[16/9] overflow-hidden">
                <EditableImage 
                  collectionName="galleryItems"
                  docId={item.id}
                  fieldName="afterImageURL"
                  fallbackUrl={item.image || ""}
                  alt={item.title} 
                  fill 
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-brand-navy/80 text-white rounded-none px-4 py-1 uppercase tracking-widest text-[8px] border-none">
                    Before & After
                  </Badge>
                </div>
              </div>
              <div className="p-8 text-center bg-white border-t border-brand-rose/20">
                <EditableText 
                  collectionName="galleryItems"
                  docId={item.id}
                  fieldName="category"
                  fallbackValue={item.category}
                  tag="span"
                  className="text-[10px] uppercase tracking-widest text-brand-rose font-bold block mb-2"
                />
                <EditableText 
                  collectionName="galleryItems"
                  docId={item.id}
                  fieldName="title"
                  fallbackValue={item.title}
                  tag="h3"
                  className="text-2xl font-headline mb-4 text-brand-navy"
                />
                <EditableText 
                  collectionName="galleryItems"
                  docId={item.id}
                  fieldName="description"
                  fallbackValue={item.description}
                  tag="p"
                  multiline
                  className="text-sm text-muted-foreground leading-relaxed italic font-light"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-brand-navy/5 border border-brand-rose text-center max-w-4xl mx-auto">
          <p className="text-xs italic text-muted-foreground leading-relaxed font-light">
            "Every face is unique. Our clinical expertise ensures your results are as natural as they are beautiful."
          </p>
        </div>
      </div>
    </div>
  );
}
