
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import BookingButton from "./booking-button";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Providers", href: "/providers" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const logo = PlaceHolderImages.find(img => img.id === 'logo');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      scrolled ? "bg-brand-cream/98 backdrop-blur-md border-b shadow-sm py-4" : "bg-brand-cream/40 py-8"
    )}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center">
          {/* Centered Large Logo */}
          <Link href="/" className="mb-8 transition-transform duration-500 hover:scale-[1.02]">
            {logo?.imageUrl && !imageError ? (
              <div className={cn(
                "relative transition-all duration-500",
                scrolled ? "w-40 h-16 md:w-48 md:h-20" : "w-56 h-28 md:w-72 md:h-36"
              )}>
                <Image 
                  src={logo.imageUrl} 
                  alt="Lauren Bays Beauty Logo" 
                  fill 
                  className="object-contain"
                  priority
                  onError={() => setImageError(true)}
                />
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl font-headline tracking-tighter uppercase leading-none text-brand-burgundy">Lauren Bays</span>
                <span className="text-xs tracking-[0.5em] uppercase opacity-80 leading-none mt-2 text-brand-rose">Beauty</span>
              </div>
            )}
          </Link>

          {/* Desktop Nav - Centered below logo */}
          <div className="hidden lg:flex items-center justify-center w-full pt-6 border-t border-brand-gold/10">
            <div className="flex items-center space-x-12">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[10px] uppercase tracking-[0.25em] font-medium hover:text-brand-rose transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pl-6 border-l border-brand-gold/20">
                <BookingButton size="sm" className="px-6 py-4 bg-brand-gold text-white hover:bg-brand-burgundy" />
              </div>
            </div>
          </div>

          {/* Mobile Toggle - Positioned to the right */}
          <button 
            className="lg:hidden absolute right-6 top-8 p-2 text-brand-burgundy"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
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
              className="text-lg font-headline uppercase tracking-widest text-brand-burgundy"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-6 w-full">
            <BookingButton className="w-full py-8 text-sm" />
          </div>
        </div>
      </div>
    </nav>
  );
}
