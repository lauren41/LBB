'use client';

import { services as staticServices } from "@/lib/data";
import BookingButton from "@/components/booking-button";
import { Plus, Trash2, Loader2, Image as ImageIcon } from "lucide-react";
import { EditableImage } from "@/components/editable-image";
import { EditableText } from "@/components/editable-text";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { useIsAdmin } from "@/hooks/use-is-admin";
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function ServicesPage() {
  const { isAdmin } = useIsAdmin();
  const db = useFirestore();

  const servicesRef = useMemoFirebase(() => db ? collection(db, 'services') : null, [db]);
  const categoriesRef = useMemoFirebase(() => db ? collection(db, 'categories') : null, [db]);

  const { data: firestoreServices, isLoading: isServicesLoading } = useCollection(servicesRef);
  const { data: firestoreCategories, isLoading: isCategoriesLoading } = useCollection(categoriesRef);
  
  const displayServices = firestoreServices && firestoreServices.length > 0 ? firestoreServices : staticServices;

  const staticCategoryNames = Array.from(new Set(staticServices.map(s => s.category)));
  const firestoreCategoryMap = new Map(firestoreCategories?.map(c => [c.name, c]) || []);
  const allCategoryNames = Array.from(new Set([...firestoreCategoryMap.keys(), ...staticCategoryNames]));

  const sortedCategories = allCategoryNames.sort((a, b) => {
    const catA = firestoreCategoryMap.get(a);
    const catB = firestoreCategoryMap.get(b);
    const orderA = catA?.displayOrder ?? 999;
    const orderB = catB?.displayOrder ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return a.localeCompare(b);
  });

  const handleAddService = (category: string) => {
    if (!servicesRef) return;
    addDocumentNonBlocking(servicesRef, {
      title: 'New Treatment',
      category: category,
      price: 'Starting at $0',
      description: 'Describe the new luxury treatment here...',
      benefits: ['Custom Protocol', 'Clinical Results'],
      imageURL: 'https://picsum.photos/seed/new-service/800/600',
      displayOrder: 0
    });
  };

  const handleDeleteService = (id: string) => {
    if (!db) return;
    deleteDocumentNonBlocking(doc(db, 'services', id));
  };

  const handleUpdateOrder = (id: string, order: string) => {
    if (!db) return;
    const val = parseInt(order);
    if (isNaN(val)) return;
    updateDocumentNonBlocking(doc(db, 'services', id), { displayOrder: val });
  };

  const isLoading = isServicesLoading || isCategoriesLoading;

  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">
            Curated Treatments
          </h1>
        </div>

        {isLoading && (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-brand-gold" />
          </div>
        )}

        {!isLoading && (
          <div className="space-y-32">
            {sortedCategories.map((category) => {
              const servicesInCategory = displayServices
                .filter(s => s.category === category)
                .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

              if (servicesInCategory.length === 0 && !isAdmin) return null;

              return (
                <div key={category} className="space-y-12">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-6 flex-1">
                      <h2 className="text-3xl md:text-4xl font-headline italic text-brand-navy whitespace-nowrap">{category}</h2>
                      <div className="hidden sm:block h-px flex-1 bg-brand-gold/30" />
                    </div>
                    {isAdmin && (
                      <Button 
                        onClick={() => handleAddService(category)}
                        variant="outline" 
                        className="rounded-none border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white shrink-0 uppercase tracking-widest text-[10px] font-bold h-12 px-6"
                      >
                        <Plus className="w-4 h-4 mr-2" /> Add {category}
                      </Button>
                    )}
                  </div>

                  {servicesInCategory.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      {servicesInCategory.map((service) => {
                        const currentImg = service.imageURL !== undefined ? service.imageURL : service.image;
                        const hasImage = currentImg !== null && currentImg !== '';
                        
                        return (
                          <div key={service.id} className="relative flex flex-col bg-white shadow-sm border border-brand-rose group hover:shadow-xl transition-all duration-500 overflow-hidden">
                            {isAdmin && (
                              <div className="bg-brand-gold/5 border-b border-brand-gold/10 p-2 flex items-center justify-between z-10">
                                <div className="flex items-center gap-2">
                                  <span className="text-[9px] uppercase tracking-widest font-bold text-brand-gold">Display Order</span>
                                  <Input 
                                    type="number"
                                    className="w-16 h-7 text-[10px] rounded-none border-brand-gold/30"
                                    value={service.displayOrder || 0}
                                    onChange={(e) => handleUpdateOrder(service.id, e.target.value)}
                                  />
                                </div>
                                <button 
                                  onClick={() => handleDeleteService(service.id)}
                                  className="text-brand-rose hover:bg-brand-rose/10 p-1.5 transition-colors"
                                  title="Delete Service"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                            
                            <div className="p-8 flex flex-col lg:flex-row gap-8">
                              {/* Admin placeholder for imageless layout handles the full-width logic */}
                              {!hasImage && isAdmin && (
                                <div className="relative w-full lg:w-48 aspect-square flex-shrink-0 overflow-hidden border border-dashed border-brand-gold/20 flex flex-col items-center justify-center bg-brand-cream/30 opacity-40 group-hover:opacity-100 transition-opacity">
                                  <ImageIcon className="w-8 h-8 text-brand-gold/40 mb-2" />
                                  <span className="text-[8px] uppercase tracking-widest font-bold text-brand-gold/40">Imageless Layout</span>
                                  <div className="absolute inset-0">
                                    <EditableImage 
                                      collectionName="services"
                                      docId={service.id}
                                      fieldName="imageURL"
                                      fallbackUrl=""
                                      alt="Upload"
                                      fill
                                      className="opacity-0"
                                    />
                                  </div>
                                </div>
                              )}

                              {hasImage && (
                                <div className="relative w-full lg:w-48 aspect-square flex-shrink-0 overflow-hidden shadow-sm border border-brand-rose/10">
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
                              )}
                              
                              <div className={cn("flex-1 flex flex-col justify-between space-y-4", !hasImage && !isAdmin && "w-full")}>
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
                                    className="text-sm text-muted-foreground leading-relaxed font-light"
                                  />
                                </div>
                                <div className="pt-4 mt-auto">
                                  <BookingButton size="sm" label="Book This Treatment" className="w-full lg:w-auto" />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-12 border-2 border-dashed border-brand-gold/10 text-muted-foreground italic text-sm">
                      No treatments currently listed in this category.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-32 p-8 md:p-16 bg-brand-navy text-white text-center rounded-none relative overflow-hidden border border-brand-gold/20">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-headline mb-6 italic">Not sure which treatment is right for you?</h2>
            <p className="text-base md:text-lg opacity-80 mb-10 font-light leading-relaxed">
              Schedule an Initial Consultation to discuss your goals with our aesthetic specialists.
            </p>
            <BookingButton label="Schedule Consultation" className="bg-brand-gold text-white hover:bg-white hover:text-brand-navy w-full md:w-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
