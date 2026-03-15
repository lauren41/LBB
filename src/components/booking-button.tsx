"use client";

import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BookingButtonProps extends ButtonProps {
  label?: string;
}

export default function BookingButton({ label = "Book Appointment", className, variant = "default", ...props }: BookingButtonProps) {
  const handleBooking = () => {
    if (typeof window !== 'undefined' && (window as any).Mangomint?.open) {
      (window as any).Mangomint.open();
    } else {
      window.open("https://booking.mangomint.com/470523", "_blank");
    }
  };

  return (
    <Button
      onClick={handleBooking}
      className={cn(
        "font-bold tracking-[0.2em] uppercase text-[11px] px-8 py-6 rounded-none transition-all",
        variant === "default" ? "bg-brand-gold hover:bg-brand-navy text-white" : "border-brand-gold/30 hover:border-brand-gold text-brand-navy",
        className
      )}
      variant={variant === "default" ? "default" : "outline"}
      {...props}
    >
      {label}
    </Button>
  );
}
