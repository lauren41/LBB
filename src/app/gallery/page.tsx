
'use client';

import { galleryItems as staticGallery } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { EditableImage } from "@/components/editable-image";
import { EditableText } from "@/components/editable-text";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { useIsAdmin } from "@/hooks/use-is-admin";
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Loader2, ArrowUp01 } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function GalleryPage() {
  const { isAdmin } = useIsAdmin();
  const db = useFirestore();

  const galleryRef = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'galleryItems');
  }, [db]);

  const { data: firestoreGallery, isLoading } = useCollection(galleryRef);
  const displayGallery = (firestoreGallery && firestoreGallery.length > 0 ? firestoreGallery : staticGallery)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const handleAddResult = () => {
    if (!galleryRef) return;
    addDocumentNonBlocking(galleryRef, {
      title: 'New Transformation',
      category: 'Injectables',
      description: 'Describe the transformation and the treatment used...',
      afterImageURL: 'https://picsum.photos/seed/new-result/800/800',
      displayOrder: 0
    });
  };

  const handleDeleteResult = (id: string) => {
    if (!db || !window.confirm("Remove this gallery item?")) return;
    deleteDocumentNonBlocking(doc(db, 'galleryItems', id));
  };

  const handleUpdateOrder = (id: string, order: string) => {
    if (!db) return;
    const val = parseInt(order);
    if (isNaN(val)) return;
    updateDocumentNonBlocking(doc(db, 'galleryItems', id), { displayOrder: val });
  };

  return (
    <div className="pt-40 pb-32 min-h-screen bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Our Results</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">The Art of Transformation</h1>
          {isAdmin && (
            <Button 
              onClick={handleAddResult}
              className="mt-8 bg-brand-gold text-white rounded-none uppercase tracking-widest text-xs py-6 px-10"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Gallery Item
            </Button>
          )}
        </div>

        {isLoading && (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-brand-gold" />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {displayGallery.map((item) => (
            <div key={item.id} className="relative bg-white overflow-hidden border border-brand-rose shadow-lg group">
              {isAdmin && (
                <div className="absolute top-4 right-4 flex gap-2 z-10">
                   <div className="bg-white border border-brand-gold p-1 flex items-center shadow-lg">
                    <ArrowUp01 className="w-3 h-3 text-brand-gold mr-1" />
                    <Input 
                      type="number"
                      className="w-12 h-6 text-[10px] p-1 border-none focus-visible:ring-0"
                      value={item.displayOrder || 0}
                      onChange={(e) => handleUpdateOrder(item.id, e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={() => handleDeleteResult(item.id)}
                    className="bg-white text-brand-rose border border-brand-rose p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
              <div className="relative aspect-[16/9] overflow-hidden">
                <EditableImage 
                  collectionName="galleryItems"
                  docId={item.id}
                  fieldName="afterImageURL"
                  fallbackUrl={item.image || item.afterImageURL || ""}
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
      </div>
    </div>
  );
}
