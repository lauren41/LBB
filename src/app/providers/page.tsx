
'use client';

import { providers as staticProviders } from "@/lib/data";
import BookingButton from "@/components/booking-button";
import { cn } from "@/lib/utils";
import { EditableImage } from "@/components/editable-image";
import { EditableText } from "@/components/editable-text";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { useIsAdmin } from "@/hooks/use-is-admin";
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Loader2, ArrowUp01 } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function ProvidersPage() {
  const { isAdmin } = useIsAdmin();
  const db = useFirestore();

  const providersRef = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'providers');
  }, [db]);

  const { data: firestoreProviders, isLoading } = useCollection(providersRef);
  const displayProviders = (firestoreProviders && firestoreProviders.length > 0 ? firestoreProviders : staticProviders)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const handleAddProvider = () => {
    if (!providersRef) return;
    addDocumentNonBlocking(providersRef, {
      name: 'New Provider',
      title: 'Aesthetic Specialist',
      bio: 'Describe the new team member\'s expertise and passion...',
      headshotURL: 'https://picsum.photos/seed/new-provider/600/800',
      displayOrder: 0
    });
  };

  const handleDeleteProvider = (id: string) => {
    if (!db || !window.confirm("Remove this provider from the team?")) return;
    deleteDocumentNonBlocking(doc(db, 'providers', id));
  };

  const handleUpdateOrder = (id: string, order: string) => {
    if (!db) return;
    const val = parseInt(order);
    if (isNaN(val)) return;
    updateDocumentNonBlocking(doc(db, 'providers', id), { displayOrder: val });
  };

  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Experts</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 text-brand-navy">The Lauren Bays Team</h1>
          {isAdmin && (
            <Button 
              onClick={handleAddProvider}
              className="mt-8 bg-brand-navy text-white rounded-none uppercase tracking-widest text-xs py-6 px-10 h-auto"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Team Member
            </Button>
          )}
        </div>

        {isLoading && (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-brand-gold" />
          </div>
        )}

        <div className="space-y-32 max-w-7xl mx-auto">
          {displayProviders.map((provider, index) => (
            <div 
              key={provider.id} 
              className={cn(
                "flex flex-col lg:flex-row gap-12 lg:gap-20 items-center group relative p-8 bg-white border border-brand-rose/10 shadow-sm",
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              )}
            >
              {isAdmin && (
                <div className="absolute top-0 left-0 right-0 bg-brand-gold/5 border-b border-brand-gold/10 p-3 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Display Order</span>
                    <Input 
                      type="number"
                      className="w-16 h-8 text-xs rounded-none border-brand-gold/30"
                      value={provider.displayOrder || 0}
                      onChange={(e) => handleUpdateOrder(provider.id, e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={() => handleDeleteProvider(provider.id)}
                    className="text-brand-rose hover:bg-brand-rose/10 p-2 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              )}
              <div className="relative w-full lg:w-2/5 aspect-[4/5] shadow-2xl overflow-hidden border border-brand-rose mt-12 lg:mt-0">
                <EditableImage 
                  collectionName="providers"
                  docId={provider.id}
                  fieldName="headshotURL"
                  fallbackUrl={provider.image || provider.headshotURL || ""}
                  alt={provider.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="flex-1 space-y-8 py-8">
                <div>
                  <EditableText 
                    collectionName="providers"
                    docId={provider.id}
                    fieldName="name"
                    fallbackValue={provider.name}
                    tag="h2"
                    className="text-4xl md:text-5xl font-headline mb-2 text-brand-navy"
                  />
                  <EditableText 
                    collectionName="providers"
                    docId={provider.id}
                    fieldName="title"
                    fallbackValue={provider.title}
                    tag="p"
                    className="text-brand-rose text-xs uppercase tracking-[0.4em] font-bold italic block"
                  />
                </div>
                
                <EditableText 
                  collectionName="providers"
                  docId={provider.id}
                  fieldName="bio"
                  fallbackValue={provider.bio}
                  tag="p"
                  multiline
                  className="text-lg leading-relaxed text-muted-foreground font-light"
                />

                <div className="pt-8">
                  <BookingButton label={`Book with ${provider.name.split(' ')[0]}`} className="w-full sm:w-auto" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
