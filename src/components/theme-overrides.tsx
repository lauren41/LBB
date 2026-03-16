'use client';

import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useEffect, useState } from 'react';

/**
 * ThemeOverrides fetches the global site configuration from Firestore
 * and injects dynamic CSS variables into the document head to override
 * the default ShadCN and brand colors.
 */
export function ThemeOverrides() {
  const db = useFirestore();
  const configRef = useMemoFirebase(() => {
    if (!db) return null;
    return doc(db, 'siteConfiguration', 'singleton');
  }, [db]);

  const { data: config } = useDoc(configRef);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !config) return null;

  // Extract colors or use defaults from globals.css
  const primaryHsl = config.primaryColorHsl || '45 70% 60%'; // Default Gold
  const accentHsl = config.accentColorHsl || '15 40% 65%';   // Default Rose
  const backgroundHsl = config.backgroundColorHsl || '45 10% 97%';

  return (
    <style dangerouslySetInnerHTML={{
      __html: `
        :root {
          --primary: ${primaryHsl};
          --accent: ${accentHsl};
          --secondary: ${accentHsl};
          --background: ${backgroundHsl};
          --ring: ${primaryHsl};
        }
        /* Custom brand color overrides for Tailwind classes */
        .text-brand-gold { color: hsl(${primaryHsl}); }
        .bg-brand-gold { background-color: hsl(${primaryHsl}); }
        .border-brand-gold { border-color: hsl(${primaryHsl}); }
        
        .text-brand-rose { color: hsl(${accentHsl}); }
        .bg-brand-rose { background-color: hsl(${accentHsl}); }
        .border-brand-rose { border-color: hsl(${accentHsl}); }
        
        .bg-brand-cream { background-color: hsl(${backgroundHsl}); }
      `
    }} />
  );
}
