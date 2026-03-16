
'use client';

import { providers as staticProviders } from "@/lib/data";
import BookingButton from "@/components/booking-button";
import { cn } from "@/lib/utils";
import { EditableImage } from "@/components/editable-image";
import { EditableText } from "@/components/editable-text";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { useIsAdmin } from "@/hooks/use-is-admin";
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Loader2 } from "lucide-react";

export default function ProvidersPage() {
  const { isAdmin } = useIsAdmin();
  const db = useFirestore();

  const providersRef = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'providers');
  }, [db]);

  const { data: firestoreProviders, isLoading } = useCollection(providersRef);
  const displayProviders = firestoreProviders && firestoreProviders.length > 0 ? firestoreProviders : staticProviders;

  const handleAddProvider = () => {
    if (!providersRef) return;
    addDocumentNonBlocking(providersRef, {
      name: 'New Provider',
      title: 'Aesthetic Specialist',
      bio: 'Describe the new team member\'s expertise and passion...',
      headshotURL: 'https://picsum.photos/seed/new-provider/600/800'
    });
  };

  const handleDeleteProvider = (id: string) => {
    if (!db || !window.confirm("Remove this provider from the team?")) return;
    deleteDocumentNonBlocking(doc(db, 'providers', id));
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
              className="mt-8 bg-brand-navy text-white rounded-none uppercase tracking-widest text-xs py-6 px-10"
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

        <div className="space-y-32">
          {displayProviders.map((provider, index) => (
            <div 
              key={provider.id} 
              className={cn(
                "flex flex-col lg:flex-row gap-16 items-center group",
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              )}
            >
              <div className="relative w-full lg:w-2/5 aspect-[4/5] shadow-2xl overflow-hidden border border-brand-rose">
                {isAdmin && (
                  <button 
                    onClick={() => handleDeleteProvider(provider.id)}
                    className="absolute top-4 right-4 bg-white text-brand-rose border border-brand-rose p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <EditableImage 
                  collectionName="providers"
                  docId={provider.id}
                  fieldName="headshotURL"
                  fallbackUrl={provider.image || provider.headshotURL || ""}
                  alt={provider.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 border-[20px] border-white/10 pointer-events-none" />
              </div>
              
              <div className="flex-1 space-y-8">
                <div>
                  <EditableText 
                    collectionName="providers"
                    docId={provider.id}
                    fieldName="name"
                    fallbackValue={provider.name}
                    tag="h2"
                    className="text-5xl font-headline mb-2"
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
