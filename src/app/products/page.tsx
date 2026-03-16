
'use client';

import { productLines as staticProducts } from "@/lib/data";
import { Info, Plus, Trash2, Loader2 } from "lucide-react";
import Link from "next/link";
import { EditableImage } from "@/components/editable-image";
import { EditableText } from "@/components/editable-text";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { useIsAdmin } from "@/hooks/use-is-admin";
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Button } from "@/components/ui/button";

export default function ProductsPage() {
  const { isAdmin } = useIsAdmin();
  const db = useFirestore();

  const productsRef = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'products');
  }, [db]);

  const { data: firestoreProducts, isLoading } = useCollection(productsRef);
  const displayProducts = firestoreProducts && firestoreProducts.length > 0 ? firestoreProducts : staticProducts;

  const handleAddProduct = () => {
    if (!productsRef) return;
    addDocumentNonBlocking(productsRef, {
      name: 'New Product Line',
      description: 'Share details about this new medical-grade partner line...',
      imageURL: 'https://picsum.photos/seed/new-product/800/800'
    });
  };

  const handleDeleteProduct = (id: string) => {
    if (!db || !window.confirm("Delete this product line?")) return;
    deleteDocumentNonBlocking(doc(db, 'products', id));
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
                className="bg-brand-gold text-white rounded-none uppercase tracking-widest text-xs py-6 px-10"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProducts.map((line) => (
            <div key={line.id} className="relative bg-white group overflow-hidden border border-brand-rose hover:shadow-2xl transition-all duration-500">
              {isAdmin && (
                <button 
                  onClick={() => handleDeleteProduct(line.id)}
                  className="absolute top-4 right-4 bg-white text-brand-rose border border-brand-rose p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <div className="relative aspect-square overflow-hidden bg-brand-cream p-12">
                <EditableImage 
                  collectionName="products"
                  docId={line.id}
                  fieldName="imageURL"
                  fallbackUrl={line.image || line.imageURL || ""}
                  alt={line.name} 
                  fill 
                  className="object-contain p-12 group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-10 text-center">
                <span className="text-[10px] uppercase tracking-[0.3em] text-brand-rose font-medium block mb-3">Partner Brand</span>
                <EditableText 
                  collectionName="products"
                  docId={line.id}
                  fieldName="name"
                  fallbackValue={line.name}
                  tag="h3"
                  className="text-2xl font-headline mb-4"
                />
                <EditableText 
                  collectionName="products"
                  docId={line.id}
                  fieldName="description"
                  fallbackValue={line.description}
                  tag="p"
                  multiline
                  className="text-sm text-muted-foreground leading-relaxed mb-8 h-24 line-clamp-4 font-light"
                />
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-gold hover:text-brand-navy transition-all"
                >
                  <Info className="w-3 h-3" /> Inquire About the Line
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 p-16 border-2 border-dashed border-brand-gold/20 text-center bg-white/50">
          <h2 className="text-3xl font-headline mb-4 italic">Curated Skincare Routines</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light mb-8">
            Every skin journey begins with a professional analysis. Our providers will help you build a personalized routine using these clinical lines to deliver the results you desire.
          </p>
          <Link 
            href="/contact" 
            className="inline-block px-10 py-5 bg-brand-navy text-white uppercase text-xs tracking-widest font-medium hover:bg-brand-gold transition-all"
          >
            Schedule a Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
