
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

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
          {/* Centered Brand Identity */}
          <Link href="/" className="mb-6 transition-transform duration-500 hover:scale-[1.02]">
            <div className="flex flex-col items-center">
              {/* Monogram Section */}
              <div className={cn(
                "flex items-baseline mb-1 transition-all duration-500",
                scrolled ? "opacity-0 h-0 overflow-hidden" : "opacity-100"
              )}>
                <span className="font-headline text-4xl text-brand-gold leading-none">L</span>
                <span className="font-headline text-4xl text-brand-rose leading-none -ml-1">B</span>
              </div>
              
              {/* Text Logo Section */}
              <span className={cn(
                "font-headline tracking-[0.05em] uppercase leading-none text-brand-gold transition-all duration-500",
                scrolled ? "text-xl md:text-2xl" : "text-2xl md:text-4xl"
              )}>
                Lauren Bays
              </span>
              <span className={cn(
                "tracking-[0.4em] uppercase font-light leading-none mt-2 text-brand-gold transition-all duration-500",
                scrolled ? "text-[7px]" : "text-[9px] md:text-[11px]"
              )}>
                Beauty
              </span>
            </div>
          </Link>

          {/* Desktop Nav - Centered below logo */}
          <div className="hidden lg:flex items-center justify-center w-full pt-6 border-t border-brand-gold/10">
            <div className="flex items-center space-x-12">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[10px] uppercase tracking-[0.25em] font-medium text-brand-gold hover:text-brand-burgundy transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden absolute right-6 top-8 p-2 text-brand-gold"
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
              className="text-lg font-headline uppercase tracking-widest text-brand-gold"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
