
"use client";

import Link from "next/link";
import { Instagram, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-brand-cream/80 py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-20">
          <Link href="/" className="mb-10 transition-opacity hover:opacity-80">
            <div className="flex flex-col items-center">
              {/* Monogram - Significantly Larger */}
              <div className="flex items-baseline mb-4">
                <span className="font-headline text-7xl md:text-8xl text-brand-gold leading-none">L</span>
                <span className="font-headline text-7xl md:text-8xl text-brand-rose leading-none -ml-2 md:-ml-3">B</span>
              </div>
              {/* Text */}
              <div className="flex flex-col items-center">
                <span className="text-2xl font-headline tracking-widest uppercase leading-none text-brand-rose">Lauren Bays</span>
                <span className="text-[8px] tracking-[0.4em] uppercase text-brand-rose/60 leading-none mt-2">Beauty</span>
              </div>
            </div>
          </Link>
          <div className="flex space-x-8">
            <a href="https://instagram.com/laurenbaysbeauty" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors flex items-center gap-2">
              <Instagram className="w-5 h-5" />
              <span className="text-[10px] uppercase tracking-widest font-bold">@laurenbaysbeauty</span>
            </a>
          </div>
        </div>

        <div className="border-y border-white/10 py-16">
          <div className="max-w-xs mx-auto text-center space-y-6">
            <h4 className="text-white font-headline text-lg uppercase tracking-wider italic">Contact</h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex items-start justify-center space-x-3">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-gold flex-shrink-0" />
                <span>4840 Roswell Rd E-250<br />Atlanta, GA 30342</span>
              </li>
              <li className="flex items-center justify-center space-x-3">
                <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>678.929.0889</span>
              </li>
              <li className="flex items-center justify-center space-x-3">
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
