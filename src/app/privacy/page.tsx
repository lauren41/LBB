import { Mail, MapPin, Phone } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-40 pb-32 bg-brand-cream/20">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Legal</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight text-brand-navy">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground italic font-light">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>

        <div className="bg-white p-8 md:p-16 shadow-sm border border-brand-gold/10 space-y-12 text-brand-navy/90">
          <section className="space-y-4">
            <p className="leading-relaxed font-light">
              At Lauren Bays Beauty, your privacy is a top priority for us. This Privacy Policy outlines how we collect, use, and protect your personal information when you visit our website or engage with our services.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-headline italic border-b border-brand-gold/20 pb-2">Information We Collect</h2>
            <p className="font-light">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-3 font-light">
              <li><strong className="font-medium">Personal Information:</strong> Name, email address, phone number, date of birth, and other details submitted through appointment requests, contact forms, or newsletter signups.</li>
              <li><strong className="font-medium">Health Information:</strong> When relevant, we may collect health-related details you choose to share during booking or intake forms for treatment purposes.</li>
              <li><strong className="font-medium">Technical Data:</strong> IP address, browser type, pages visited, and time spent on our site (collected via cookies and analytics tools).</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-headline italic border-b border-brand-gold/20 pb-2">How We Use Your Information</h2>
            <p className="font-light">We use your information to:</p>
            <ul className="list-disc pl-6 space-y-2 font-light">
              <li>Provide and manage appointments and services</li>
              <li>Respond to inquiries and communications</li>
              <li>Send promotional emails and newsletters (with your consent)</li>
              <li>Improve our website and user experience</li>
              <li>Comply with legal and regulatory obligations</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-headline italic border-b border-brand-gold/20 pb-2">Sharing Your Information</h2>
            <p className="leading-relaxed font-light">
              We do not sell, rent, or share your personal information with third parties for marketing purposes. We may share data with:
            </p>
            <ul className="list-disc pl-6 space-y-2 font-light">
              <li>Service providers (e.g., booking software, email platforms) who help us operate our business</li>
              <li>Law enforcement or regulatory bodies, if required by law</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-headline italic border-b border-brand-gold/20 pb-2">Cookies & Tracking</h2>
            <p className="leading-relaxed font-light">
              Our site may use cookies to enhance your experience, analyze site traffic, and improve our content. You can manage cookie preferences in your browser settings.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-headline italic border-b border-brand-gold/20 pb-2">Your Rights</h2>
            <p className="font-light">You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 font-light">
              <li>Access the personal information we have about you</li>
              <li>Request correction or deletion of your data</li>
              <li>Opt out of promotional emails at any time (via the unsubscribe link)</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-headline italic border-b border-brand-gold/20 pb-2">Data Security</h2>
            <p className="leading-relaxed font-light">
              We take reasonable steps to protect your information from unauthorized access, alteration, or disclosure. However, no system is completely secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-headline italic border-b border-brand-gold/20 pb-2">Changes to This Policy</h2>
            <p className="leading-relaxed font-light">
              We reserve the right to update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.
            </p>
          </section>

          <section className="space-y-8 pt-8 border-t border-brand-gold/10">
            <h2 className="text-2xl font-headline italic">Contact Us</h2>
            <p className="font-light">If you have any questions or concerns about our privacy practices, please contact us at:</p>
            
            <div className="space-y-4">
              <p className="font-headline text-lg">Lauren Bays Beauty</p>
              <div className="space-y-3 font-light text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-gold mt-1" />
                  <span>4840 Roswell Rd NE<br />E-250<br />Atlanta, GA 30342</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-brand-gold" />
                  <span>Call: 678.929.0889 | Text: 678.929.9090</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-brand-gold" />
                  <span>info@laurenbaysbeauty.com</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
