
'use client';

import { useState } from 'react';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Lock, LogOut, Loader2, ShieldCheck, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AdminPage() {
  const auth = useAuth();
  const { isAdmin, isLoading } = useIsAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsLoggingIn(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message || 'Failed to sign in. Please check your credentials.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-40 flex items-center justify-center bg-brand-cream/20">
        <Loader2 className="w-12 h-12 animate-spin text-brand-gold" />
      </div>
    );
  }

  if (isAdmin) {
    return (
      <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20">
        <div className="container mx-auto px-6 max-w-2xl">
          <Card className="border-brand-gold/20 shadow-xl rounded-none">
            <CardHeader className="text-center">
              <ShieldCheck className="w-12 h-12 text-brand-gold mx-auto mb-4" />
              <CardTitle className="text-3xl font-headline italic">Administrator Panel</CardTitle>
              <CardDescription>You are currently logged in with full administrative privileges.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 bg-brand-navy/5 border-l-4 border-brand-navy">
                <p className="text-sm leading-relaxed">
                  As an administrator, you can now navigate to any page on the website and hover over images to see the edit button. Changes are applied instantly.
                </p>
              </div>
              <Button 
                onClick={handleLogout}
                variant="outline"
                className="w-full py-6 border-brand-rose text-brand-rose hover:bg-brand-rose hover:text-white rounded-none uppercase tracking-widest text-[10px]"
              >
                <LogOut className="w-4 h-4 mr-2" /> Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20 flex items-center justify-center">
      <div className="container mx-auto px-6 max-w-md">
        <Card className="border-brand-gold/20 shadow-2xl rounded-none p-4">
          <CardHeader className="text-center">
            <Lock className="w-10 h-10 text-brand-navy mx-auto mb-4" />
            <CardTitle className="text-2xl font-headline">Secure Access</CardTitle>
            <CardDescription>Please enter your administrator credentials.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <Alert variant="destructive" className="rounded-none">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription className="text-[10px]">{error}</AlertDescription>
                </Alert>
              )}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold">Email Address</label>
                <Input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@laurenbaysbeauty.com" 
                  className="rounded-none focus-visible:ring-brand-gold"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold">Password</label>
                <Input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="rounded-none focus-visible:ring-brand-gold"
                  required
                />
              </div>
              <Button 
                type="submit" 
                disabled={isLoggingIn}
                className="w-full py-8 bg-brand-navy text-white hover:bg-brand-gold rounded-none uppercase tracking-[0.3em] text-xs transition-all"
              >
                {isLoggingIn ? <Loader2 className="animate-spin mr-2" /> : null}
                Authorize Access
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
