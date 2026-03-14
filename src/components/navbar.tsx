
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
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-brand-cream/95 backdrop-blur-sm border-b shadow-sm py-3" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center transition-opacity hover:opacity-80">
          {logo?.imageUrl && !imageError ? (
            <div className="relative w-40 h-12 md:w-56 md:h-16">
              <Image 
                src={logo.imageUrl} 
                alt="Lauren Bays Beauty Logo" 
                fill 
                className="object-contain object-left"
                priority
                onError={() => setImageError(true)}
              />
            </div>
          ) : (
            <div className="flex flex-col">
              <span className="text-xl font-headline tracking-tighter uppercase leading-none text-brand-burgundy">Lauren Bays</span>
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-80 leading-none mt-1 text-brand-rose">Beauty</span>
            </div>
          )}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-widest hover:text-brand-rose transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <BookingButton className="ml-4" size="sm" />
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-brand-burgundy"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={cn(
        "lg:hidden fixed inset-0 z-40 bg-brand-cream transition-transform duration-300 ease-in-out pt-24",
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
