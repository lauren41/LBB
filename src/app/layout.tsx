import type {Metadata} from 'next';
import './globals.css';
import Script from 'next/script';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { ThemeOverrides } from '@/components/theme-overrides';

export const metadata: Metadata = {
  title: 'Lauren Bays Beauty | Luxury Med Spa Atlanta',
  description: 'Elevated aesthetic care and luxury wellness spa in Atlanta and Sandy Springs.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-brand-rose/30">
        <FirebaseClientProvider>
          <ThemeOverrides />
          <Script id="mangomint-config" strategy="beforeInteractive">
            {`
              window.Mangomint = window.Mangomint || {};
              window.Mangomint.CompanyId = 470523;
            `}
          </Script>
          <Script src="https://booking.mangomint.com/app.js" strategy="lazyOnload" />
          
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
