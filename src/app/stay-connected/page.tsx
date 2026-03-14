
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Loader2, Mail, Bell, Sparkles } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function StayConnectedPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-32 pb-32 flex items-center justify-center bg-brand-cream/30 px-6">
        <Card className="max-w-xl w-full border-brand-gold/20 shadow-2xl rounded-none p-12 text-center">
          <CheckCircle2 className="w-20 h-20 text-brand-gold mx-auto mb-8 animate-bounce" />
          <h1 className="text-4xl font-headline mb-6">Welcome to our Community</h1>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed font-light">
            Thank you for staying connected. You'll be the first to hear about our latest treatments, exclusive events, and luxury skincare insights.
          </p>
          <Button 
            onClick={() => window.location.href = "/"}
            className="px-12 py-6 bg-brand-burgundy rounded-none text-white uppercase tracking-widest text-xs"
          >
            Back to Home
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <div className="hidden lg:block lg:w-1/2 relative">
        <Image 
          src={PlaceHolderImages.find(img => img.id === 'hero-lifestyle')?.imageUrl || ""}
          alt="Luxury Aesthetic Experience"
          fill
          className="object-cover brightness-[0.7]"
        />
        <div className="absolute inset-0 bg-brand-burgundy/30 mix-blend-multiply" />
        <div className="absolute bottom-20 left-20 right-20 text-white">
          <h2 className="text-5xl font-headline mb-6">Radiance is an Evolution.</h2>
          <p className="text-xl font-light opacity-90 leading-relaxed max-w-lg">
            Stay inspired with our curated wellness insights and priority access to new treatment launches.
          </p>
        </div>
      </div>

      <div className="flex-1 bg-brand-cream/30 pt-40 pb-20 px-6 md:px-20 flex flex-col justify-center">
        <div className="max-w-lg mx-auto lg:mx-0">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Join Our Mailing List</span>
          <h1 className="text-4xl md:text-5xl font-headline mb-8 leading-tight">Stay Connected With Lauren Bays Beauty</h1>
          <p className="text-lg text-muted-foreground mb-12 font-light leading-relaxed">
            Be the first to hear about new treatments, skincare tips, events, and exclusive offers.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-[10px] uppercase tracking-widest font-bold">First Name</Label>
                <Input id="firstName" placeholder="Enter first name" required className="rounded-none border-brand-gold/20 focus-visible:ring-brand-gold py-6" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-[10px] uppercase tracking-widest font-bold">Last Name</Label>
                <Input id="lastName" placeholder="Enter last name" required className="rounded-none border-brand-gold/20 focus-visible:ring-brand-gold py-6" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold">Email Address</Label>
              <Input id="email" type="email" placeholder="email@example.com" required className="rounded-none border-brand-gold/20 focus-visible:ring-brand-gold py-6" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-[10px] uppercase tracking-widest font-bold">Phone Number (Optional)</Label>
              <Input id="phone" type="tel" placeholder="(555) 000-0000" className="rounded-none border-brand-gold/20 focus-visible:ring-brand-gold py-6" />
            </div>

            <div className="flex items-start space-x-3 pt-4">
              <Checkbox id="consent" className="mt-1 border-brand-gold/50 data-[state=checked]:bg-brand-gold rounded-none" />
              <Label htmlFor="consent" className="text-xs text-muted-foreground leading-relaxed cursor-pointer font-light">
                I agree to receive marketing communications and stay updated on latest news and offers from Lauren Bays Beauty.
              </Label>
            </div>

            <Button 
              type="submit" 
              className="w-full py-8 mt-8 bg-brand-burgundy text-white rounded-none uppercase tracking-[0.3em] text-xs hover:bg-brand-gold transition-all"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : null}
              Join Our Community
            </Button>
          </form>

          <div className="mt-16 pt-8 border-t border-brand-gold/20 grid grid-cols-3 gap-8">
            <div className="text-center">
              <Mail className="w-6 h-6 text-brand-rose mx-auto mb-3" />
              <p className="text-[10px] uppercase tracking-widest font-bold">Weekly Tips</p>
            </div>
            <div className="text-center">
              <Bell className="w-6 h-6 text-brand-gold mx-auto mb-3" />
              <p className="text-[10px] uppercase tracking-widest font-bold">Priority Access</p>
            </div>
            <div className="text-center">
              <Sparkles className="w-6 h-6 text-brand-taupe mx-auto mb-3" />
              <p className="text-[10px] uppercase tracking-widest font-bold">Member Offers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
