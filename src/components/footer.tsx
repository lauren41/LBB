
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Instagram, MapPin, Phone, Mail } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Footer() {
  const [imageError, setImageError] = useState(false);
  const logo = PlaceHolderImages.find(img => img.id === 'logo');

  return (
    <footer className="bg-brand-burgundy text-brand-cream/80 py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-20">
          <Link href="/" className="mb-10 transition-opacity hover:opacity-80">
            {logo?.imageUrl && !imageError ? (
              <div className="relative w-64 h-32 brightness-0 invert">
                <Image 
                  src={logo.imageUrl} 
                  alt="Lauren Bays Beauty Logo" 
                  fill 
                  className="object-contain"
                  onError={() => setImageError(true)}
                />
              </div>
            ) : (
              <div className="flex flex-col items-center text-white">
                <span className="text-3xl font-headline tracking-tighter uppercase leading-none">Lauren Bays</span>
                <span className="text-xs tracking-[0.4em] uppercase opacity-80 leading-none mt-2">Beauty</span>
              </div>
            )}
          </Link>
          <div className="flex space-x-8">
            <a href="https://instagram.com/laurenbaysbeauty" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors flex items-center gap-2">
              <Instagram className="w-5 h-5" />
              <span className="text-[10px] uppercase tracking-widest font-bold">Instagram</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 border-y border-white/10 py-16 text-center md:text-left">
          <div className="space-y-6">
            <h4 className="text-white font-headline text-lg uppercase tracking-wider italic">Philosophy</h4>
            <p className="text-sm leading-relaxed font-light">
              An elevated approach to clinical beauty, where every treatment plan is individually curated to achieve natural results.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-headline text-lg uppercase tracking-wider italic">Navigation</h4>
            <ul className="grid grid-cols-2 gap-4 text-[10px] uppercase tracking-[0.2em] font-medium">
              <li><Link href="/about" className="hover:text-brand-gold transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-brand-gold transition-colors">Services</Link></li>
              <li><Link href="/gallery" className="hover:text-brand-gold transition-colors">Before & After</Link></li>
              <li><Link href="/ai-advisor" className="hover:text-brand-gold transition-colors">Treatment Advisor</Link></li>
              <li><Link href="/products" className="hover:text-brand-gold transition-colors">Products</Link></li>
              <li><Link href="/contact" className="hover:text-brand-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-headline text-lg uppercase tracking-wider italic">Contact</h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex items-start justify-center md:justify-start space-x-3">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-gold flex-shrink-0" />
                <span>4840 Roswell Rd E-250<br />Atlanta, GA 30342</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>678.929.0889</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <Mail className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>info@laurenbaysbeauty.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.3em] uppercase opacity-50 font-bold">
          <p>&copy; {new Date().getFullYear()} Lauren Bays Beauty. All Rights Reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
