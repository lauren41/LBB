
import { products } from "@/lib/data";
import Image from "next/image";
import { Info } from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Curation</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight">Medical-Grade Skincare</h1>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            We exclusively partner with clinical brands that prioritize efficacy and high-purity ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white group overflow-hidden border border-brand-gold/10 hover:shadow-2xl transition-all duration-500">
              <div className="relative aspect-square overflow-hidden bg-brand-cream p-12">
                <Image 
                  src={product.image || ""} 
                  alt={product.name} 
                  fill 
                  className="object-contain p-12 group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-10 text-center">
                <span className="text-[10px] uppercase tracking-[0.3em] text-brand-rose font-medium block mb-3">{product.brand}</span>
                <h3 className="text-2xl font-headline mb-4">{product.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 h-20 line-clamp-3">
                  {product.description}
                </p>
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-gold hover:text-brand-burgundy transition-all"
                >
                  <Info className="w-3 h-3" /> Ask Us About This Product
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 p-16 border-2 border-dashed border-brand-gold/20 text-center">
          <h2 className="text-3xl font-headline mb-4 italic">Bespoke Skincare Routines</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
            Every skin journey begins with a professional analysis. Our providers can help you build a routine that actually delivers results.
          </p>
        </div>
      </div>
    </div>
  );
}
