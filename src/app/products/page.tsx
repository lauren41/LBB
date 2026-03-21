'use client';

import { productLines as staticProducts } from "@/lib/data";
import { Info, Plus, Trash2, Loader2 } from "lucide-react";
import Link from "next/link";
import { EditableImage } from "@/components/editable-image";
import { EditableText } from "@/components/editable-text";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { useIsAdmin } from "@/hooks/use-is-admin";
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ProductsPage() {
  const { isAdmin } = useIsAdmin();
  const db = useFirestore();

  const productsRef = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'products');
  }, [db]);

  const { data: firestoreProducts, isLoading } = useCollection(productsRef);
  const displayProducts = (firestoreProducts && firestoreProducts.length > 0 ? firestoreProducts : staticProducts)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const handleAddProduct = () => {
    if (!productsRef) return;
    addDocumentNonBlocking(productsRef, {
      name: 'New Product Line',
      description: 'Share details about this new medical-grade partner line...',
      imageURL: 'https://picsum.photos/seed/new-product/800/800',
      displayOrder: 0
    });
  };

  const handleDeleteProduct = (id: string) => {
    if (!db) return;
    deleteDocumentNonBlocking(doc(db, 'products', id));
  };

  const handleUpdateOrder = (id: string, order: string) => {
    if (!db) return;
    const val = parseInt(order);
    if (isNaN(val)) return;
    updateDocumentNonBlocking(doc(db, 'products', id), { displayOrder: val });
  };

  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">Our Product Lines</h1>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            We exclusively partner with medical-grade clinical brands that prioritize efficacy, high-purity ingredients, and scientifically proven results.
          </p>
          {isAdmin && (
            <div className="mt-8">
              <Button 
                onClick={handleAddProduct}
                className="bg-brand-gold text-white rounded-none uppercase tracking-widest text-xs py-6 px-10 h-auto"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Partner Brand
              </Button>
            </div>
          )}
        </div>

        {isLoading && (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-brand-gold" />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {displayProducts.map((line) => (
            <div key={line.id} className="relative bg-white group overflow-hidden border border-brand-rose hover:shadow-2xl transition-all duration-500 flex flex-col h-full shadow-sm">
              {isAdmin && (
                <div className="bg-brand-gold/5 border-b border-brand-gold/10 p-2 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] uppercase tracking-widest font-bold text-brand-gold">Order</span>
                    <Input 
                      type="number"
                      className="w-16 h-7 text-[10px] rounded-none border-brand-gold/30"
                      value={line.displayOrder || 0}
                      onChange={(e) => handleUpdateOrder(line.id, e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={() => handleDeleteProduct(line.id)}
                    className="text-brand-rose hover:bg-brand-rose/10 p-1.5 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
              {/* Product branding image now fills the entire square container */}
              <div className="relative aspect-square overflow-hidden shrink-0 w-full h-full bg-brand-cream/50">
                <EditableImage 
                  collectionName="products"
                  docId={line.id}
                  fieldName="imageURL"
                  fallbackUrl={line.image || line.imageURL || ""}
                  alt={line.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 text-center flex flex-col flex-grow bg-white relative z-10">
                <span className="text-[10px] uppercase tracking-[0.3em] text-brand-rose font-medium block mb-3">Partner Brand</span>
                <EditableText 
                  collectionName="products"
                  docId={line.id}
                  fieldName="name"
                  fallbackValue={line.name}
                  tag="h3"
                  className="text-2xl font-headline mb-4 text-brand-navy"
                />
                <div className="flex-grow mb-8">
                  <EditableText 
                    collectionName="products"
                    docId={line.id}
                    fieldName="description"
                    fallbackValue={line.description}
                    tag="p"
                    multiline
                    className="text-sm text-muted-foreground leading-relaxed font-light line-clamp-4"
                  />
                </div>
                <Link 
                  href="/contact" 
                  className="inline-flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-gold hover:text-brand-navy transition-all mt-auto"
                >
                  <Info className="w-3 h-3" /> Inquire About the Line
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
