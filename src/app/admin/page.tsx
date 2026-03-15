
'use client';

import { useState } from 'react';
import { useAuth, useUser } from '@/firebase';
import { signInWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Lock, LogOut, Loader2, ShieldCheck, AlertCircle, Copy, Chrome } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from '@/hooks/use-toast';

export default function AdminPage() {
  const auth = useAuth();
  const { user, isUserLoading: isAuthLoading } = useUser();
  const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();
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

  const handleGoogleLogin = async () => {
    if (!auth) return;
    setIsLoggingIn(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      setError(err.message || 'Failed to sign in with Google.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  const copyUid = () => {
    if (user?.uid) {
      navigator.clipboard.writeText(user.uid);
      toast({
        title: "Copied to clipboard",
        description: "Your User UID has been copied.",
      });
    }
  };

  const isLoading = isAuthLoading || isAdminLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen pt-40 flex items-center justify-center bg-brand-cream/20">
        <Loader2 className="w-12 h-12 animate-spin text-brand-gold" />
      </div>
    );
  }

  // Case 1: Logged in and IS an admin
  if (user && isAdmin) {
    return (
      <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20">
        <div className="container mx-auto px-6 max-w-2xl">
          <Card className="border-brand-gold/20 shadow-xl rounded-none">
            <CardHeader className="text-center">
              <ShieldCheck className="w-12 h-12 text-brand-gold mx-auto mb-4" />
              <CardTitle className="text-3xl font-headline italic">Administrator Panel</CardTitle>
              <CardDescription>You are authorized with full administrative privileges.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 bg-brand-navy/5 border-l-4 border-brand-navy">
                <p className="text-sm leading-relaxed">
                  As an administrator, you can now navigate to any page on the website and hover over images to see the edit button. Changes are applied instantly to your live site.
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

  // Case 2: Logged in but NOT an admin yet (Needs setup)
  if (user && !isAdmin) {
    return (
      <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20 flex items-center justify-center">
        <div className="container mx-auto px-6 max-w-md">
          <Card className="border-brand-gold/20 shadow-2xl rounded-none p-4">
            <CardHeader className="text-center">
              <AlertCircle className="w-10 h-10 text-brand-rose mx-auto mb-4" />
              <CardTitle className="text-2xl font-headline">Setup Required</CardTitle>
              <CardDescription>You are logged in, but this account is not yet an administrator.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  To grant this account access, please copy the ID below and create a document in your Firestore <strong>roles_admin</strong> collection with this ID.
                </p>
                
                <div className="flex items-center gap-2 p-3 bg-white border border-brand-gold/20 font-mono text-xs overflow-hidden">
                  <span className="truncate flex-1">{user.uid}</span>
                  <Button size="icon" variant="ghost" onClick={copyUid} className="h-8 w-8 text-brand-gold">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2 pt-4">
                  <p className="text-[10px] uppercase tracking-widest font-bold">Quick Steps:</p>
                  <ol className="text-[10px] space-y-2 list-decimal pl-4 text-muted-foreground">
                    <li>Open your Firebase Console.</li>
                    <li>Go to <strong>Firestore Database</strong>.</li>
                    <li>Create a collection named <strong>roles_admin</strong>.</li>
                    <li>Add a document with the <strong>Document ID</strong> copied above.</li>
                    <li>Refresh this page.</li>
                  </ol>
                </div>
              </div>

              <Button 
                onClick={handleLogout}
                variant="ghost"
                className="w-full text-brand-navy hover:text-brand-rose text-[10px] uppercase tracking-widest font-bold"
              >
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Case 3: Not logged in
  return (
    <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20 flex items-center justify-center">
      <div className="container mx-auto px-6 max-w-md">
        <Card className="border-brand-gold/20 shadow-2xl rounded-none p-4">
          <CardHeader className="text-center">
            <Lock className="w-10 h-10 text-brand-navy mx-auto mb-4" />
            <CardTitle className="text-2xl font-headline">Secure Access</CardTitle>
            <CardDescription>Please enter your administrator credentials.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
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

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-brand-gold/20" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-brand-cream px-2 text-muted-foreground text-[8px] tracking-widest font-bold">Or continue with</span>
              </div>
            </div>

            <Button 
              onClick={handleGoogleLogin}
              disabled={isLoggingIn}
              variant="outline"
              className="w-full py-8 border-brand-gold/30 text-brand-navy hover:bg-brand-gold hover:text-white rounded-none uppercase tracking-[0.3em] text-xs transition-all"
            >
              <Chrome className="w-4 h-4 mr-2" /> Google Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
