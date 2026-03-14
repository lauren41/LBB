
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
    <footer className="bg-brand-burgundy text-brand-cream/80 py-20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link href="/" className="inline-block transition-opacity hover:opacity-80">
            {logo?.imageUrl && !imageError ? (
              <div className="relative w-40 h-12 brightness-0 invert">
                <Image 
                  src={logo.imageUrl} 
                  alt="Lauren Bays Beauty Logo" 
                  fill 
                  className="object-contain object-left"
                  onError={() => setImageError(true)}
                />
              </div>
            ) : (
              <div className="flex flex-col text-white">
                <span className="text-2xl font-headline tracking-tighter uppercase leading-none">Lauren Bays</span>
                <span className="text-[10px] tracking-[0.4em] uppercase opacity-80 leading-none mt-1">Beauty</span>
              </div>
            )}
          </Link>
          <p className="text-sm leading-relaxed max-w-xs">
            An elevated approach to clinical beauty in the heart of Atlanta. Where luxury meets clinical results for your best skin.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="https://instagram.com/laurenbaysbeauty" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-headline text-lg mb-6 uppercase tracking-wider">Explore</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/about" className="hover:text-brand-gold transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-brand-gold transition-colors">Services</Link></li>
            <li><Link href="/gallery" className="hover:text-brand-gold transition-colors">Before & After</Link></li>
            <li><Link href="/ai-advisor" className="hover:text-brand-gold transition-colors">Treatment Advisor</Link></li>
            <li><Link href="/stay-connected" className="hover:text-brand-gold transition-colors">Stay Connected</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-headline text-lg mb-6 uppercase tracking-wider">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 mt-1 text-brand-gold" />
              <span>4840 Roswell Rd E-250<br />Atlanta, GA 30342</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-brand-gold" />
              <span>678.929.0889</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-brand-gold" />
              <span>info@laurenbaysbeauty.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-headline text-lg mb-6 uppercase tracking-wider">Newsletter</h4>
          <p className="text-sm mb-4">Join our community for exclusive skincare tips and special offers.</p>
          <Link 
            href="/stay-connected"
            className="inline-block border-b border-brand-gold text-brand-gold hover:text-white hover:border-white transition-all py-1 text-sm uppercase tracking-widest"
          >
            Sign Up Now
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest uppercase opacity-50">
        <p>&copy; {new Date().getFullYear()} Lauren Bays Beauty. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
