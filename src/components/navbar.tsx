
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/services" },
  { label: "Providers", href: "/providers" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const db = useFirestore();

  const configRef = useMemoFirebase(() => {
    if (!db) return null;
    return doc(db, 'siteConfiguration', 'singleton');
  }, [db]);
  const { data: config } = useDoc(configRef);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBooking = () => {
    const companyId = config?.mangomintCompanyId || '470523';
    if (typeof window !== 'undefined' && (window as any).Mangomint?.open) {
      (window as any).Mangomint.open();
    } else {
      window.open(`https://booking.mangomint.com/${companyId}`, "_blank");
    }
  };

  const fullCompanyName = config?.companyName || 'Lauren Bays Beauty';
  // Strip "Beauty" from the second line if it exists to ensure it only appears on the third line
  // Uses a more robust regex to handle surrounding whitespace
  const displayName = fullCompanyName.replace(/\s*beauty\s*/gi, ' ').trim();

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      scrolled ? "bg-brand-cream/98 backdrop-blur-md border-b shadow-sm py-4" : "bg-brand-cream/40 py-6"
    )}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="transition-transform duration-500 hover:scale-[1.02] flex items-center">
            {config?.logoURL ? (
              <div className="relative h-12 w-48">
                <Image src={config.logoURL} alt={fullCompanyName} fill className="object-contain" />
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className={cn(
                  "flex items-baseline mb-1 transition-all duration-500",
                  scrolled ? "opacity-0 h-0 overflow-hidden" : "opacity-100"
                )}>
                  <span className="font-headline text-5xl md:text-6xl text-brand-gold leading-none">L</span>
                  <span className="font-headline text-5xl md:text-6xl text-brand-rose leading-none -ml-1.5 md:-ml-2">B</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className={cn(
                    "font-headline tracking-[0.05em] uppercase leading-none text-brand-rose transition-all duration-500",
                    scrolled ? "text-lg md:text-xl" : "text-xl md:text-2xl"
                  )}>
                    {displayName}
                  </span>
                  <span className={cn(
                    "tracking-[0.4em] uppercase font-bold leading-none mt-1 text-brand-rose/60 transition-all duration-500",
                    scrolled ? "text-[6px]" : "text-[8px] md:text-[10px]"
                  )}>
                    Beauty
                  </span>
                </div>
              </div>
            )}
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[10px] uppercase tracking-[0.25em] font-medium text-brand-rose hover:text-brand-gold transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={handleBooking}
              className="text-[10px] uppercase tracking-[0.25em] font-bold text-brand-rose hover:text-brand-gold transition-colors text-center border-b border-brand-rose/30 hover:border-brand-gold pb-0.5 flex flex-col leading-tight"
            >
              <span>Book</span>
              <span>Treatment</span>
            </button>
          </div>

          <button 
            className="lg:hidden p-2 text-brand-rose"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className={cn(
        "lg:hidden fixed inset-0 z-40 bg-brand-cream transition-transform duration-300 ease-in-out pt-32",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex flex-col items-center space-y-8 p-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-headline uppercase tracking-widest text-brand-rose hover:text-brand-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              handleBooking();
            }}
            className="text-lg font-headline uppercase tracking-widest text-brand-rose hover:text-brand-gold transition-colors border-b-2 border-brand-rose/30 flex flex-col items-center leading-tight"
          >
            <span>Book</span>
            <span>Treatment</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
