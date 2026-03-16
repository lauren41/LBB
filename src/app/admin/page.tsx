
'use client';

import { useState, useEffect } from 'react';
import { useAuth, useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, LogOut, Loader2, ShieldCheck, AlertCircle, Copy, Chrome, Settings, Layout, Palette, Tag, Plus, Trash2, ArrowUp01 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from '@/hooks/use-toast';
import { doc, setDoc, collection, deleteDoc } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function AdminPage() {
  const auth = useAuth();
  const db = useFirestore();
  const { user, isUserLoading: isAuthLoading } = useUser();
  const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Site Configuration State
  const configRef = useMemoFirebase(() => {
    if (!db) return null;
    return doc(db, 'siteConfiguration', 'singleton');
  }, [db]);
  const { data: config } = useDoc(configRef);
  const [formConfig, setFormConfig] = useState<any>({
    companyName: '',
    logoURL: '',
    primaryColorHsl: '',
    accentColorHsl: '',
    mangomintCompanyId: '',
  });

  // Categories State
  const categoriesRef = useMemoFirebase(() => db ? collection(db, 'categories') : null, [db]);
  const { data: categories } = useCollection(categoriesRef);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryOrder, setNewCategoryOrder] = useState('0');

  useEffect(() => {
    if (config) {
      setFormConfig({
        companyName: config.companyName || 'Lauren Bays Beauty',
        logoURL: config.logoURL || '',
        primaryColorHsl: config.primaryColorHsl || '45 70% 60%',
        accentColorHsl: config.accentColorHsl || '15 40% 65%',
        mangomintCompanyId: config.mangomintCompanyId || '470523',
      });
    }
  }, [config]);

  const handleSaveConfig = async () => {
    if (!configRef) return;
    setIsSaving(true);
    try {
      await setDoc(configRef, formConfig, { merge: true });
      toast({
        title: "Settings saved",
        description: "Global layout and configuration updated successfully.",
      });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Error saving",
        description: err.message,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddCategory = () => {
    if (!categoriesRef || !newCategoryName.trim()) return;
    addDocumentNonBlocking(categoriesRef, {
      name: newCategoryName.trim(),
      type: 'service', // Default type
      displayOrder: parseInt(newCategoryOrder) || 0,
    });
    setNewCategoryName('');
    setNewCategoryOrder('0');
    toast({
      title: "Category added",
      description: `${newCategoryName} has been created.`,
    });
  };

  const handleUpdateCategoryOrder = (id: string, order: string) => {
    if (!db) return;
    const numericOrder = parseInt(order);
    if (isNaN(numericOrder)) return;
    updateDocumentNonBlocking(doc(db, 'categories', id), {
      displayOrder: numericOrder,
    });
  };

  const handleDeleteCategory = (id: string) => {
    if (!db || !window.confirm("Delete this category? Services using this category name may no longer group correctly.")) return;
    deleteDocumentNonBlocking(doc(db, 'categories', id));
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

  if (user && isAdmin) {
    const sortedCategories = [...(categories || [])].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

    return (
      <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20">
        <div className="container mx-auto px-6 max-w-4xl">
          <Tabs defaultValue="overview" className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-headline italic text-brand-navy">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Manage your luxury med spa presence.</p>
              </div>
              <Button onClick={handleLogout} variant="outline" className="border-brand-rose text-brand-rose rounded-none uppercase tracking-widest text-[10px]">
                <LogOut className="w-4 h-4 mr-2" /> Sign Out
              </Button>
            </div>

            <TabsList className="bg-brand-navy/5 p-1 rounded-none border border-brand-gold/10">
              <TabsTrigger value="overview" className="rounded-none px-8 py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[10px] font-bold">
                <ShieldCheck className="w-4 h-4 mr-2" /> Overview
              </TabsTrigger>
              <TabsTrigger value="settings" className="rounded-none px-8 py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[10px] font-bold">
                <Settings className="w-4 h-4 mr-2" /> Site Settings
              </TabsTrigger>
              <TabsTrigger value="categories" className="rounded-none px-8 py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[10px] font-bold">
                <Tag className="w-4 h-4 mr-2" /> Categories
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <Card className="border-brand-gold/20 shadow-xl rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline italic">Authorized Access</CardTitle>
                  <CardDescription>Administrative privileges are active for your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-8 bg-brand-navy/5 border-l-4 border-brand-navy space-y-4">
                    <p className="text-sm leading-relaxed">
                      You can now navigate the live site to edit content directly:
                    </p>
                    <ul className="list-disc pl-5 text-xs space-y-2 text-muted-foreground">
                      <li>Hover over images to see the <strong>Edit/Upload</strong> icon.</li>
                      <li>Click the pencil icons next to text to update <strong>Titles, Prices, and Descriptions</strong>.</li>
                      <li>Visit pages like <strong>Services or Team</strong> to add or remove entire cards.</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings">
              <Card className="border-brand-gold/20 shadow-xl rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline italic">Global Configuration</CardTitle>
                  <CardDescription>Update your site-wide branding and integration settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-12">
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 border-b border-brand-gold/10 pb-2">
                      <Layout className="w-4 h-4 text-brand-gold" />
                      <h3 className="text-xs uppercase tracking-widest font-bold">Branding & Identity</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest">Company Name</Label>
                        <Input 
                          value={formConfig.companyName} 
                          onChange={(e) => setFormConfig({...formConfig, companyName: e.target.value})}
                          className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest">Logo Image URL</Label>
                        <Input 
                          value={formConfig.logoURL} 
                          onChange={(e) => setFormConfig({...formConfig, logoURL: e.target.value})}
                          className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold"
                          placeholder="Leave empty for text logo"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-2 border-b border-brand-gold/10 pb-2">
                      <Palette className="w-4 h-4 text-brand-gold" />
                      <h3 className="text-xs uppercase tracking-widest font-bold">Theme Colors (HSL)</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest">Primary Color (HSL)</Label>
                        <Input 
                          value={formConfig.primaryColorHsl} 
                          onChange={(e) => setFormConfig({...formConfig, primaryColorHsl: e.target.value})}
                          className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold font-mono text-xs" 
                          placeholder="45 70% 60%"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest">Accent Color (HSL)</Label>
                        <Input 
                          value={formConfig.accentColorHsl} 
                          onChange={(e) => setFormConfig({...formConfig, accentColorHsl: e.target.value})}
                          className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold font-mono text-xs"
                          placeholder="15 40% 65%"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-2 border-b border-brand-gold/10 pb-2">
                      <Chrome className="w-4 h-4 text-brand-gold" />
                      <h3 className="text-xs uppercase tracking-widest font-bold">Third-Party Integrations</h3>
                    </div>
                    <div className="space-y-2 max-w-md">
                      <Label className="text-[10px] uppercase tracking-widest">Mangomint Company ID</Label>
                      <Input 
                        value={formConfig.mangomintCompanyId} 
                        onChange={(e) => setFormConfig({...formConfig, mangomintCompanyId: e.target.value})}
                        className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold" 
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={handleSaveConfig}
                    disabled={isSaving}
                    className="w-full py-8 bg-brand-navy text-white rounded-none uppercase tracking-[0.2em] hover:bg-brand-gold transition-all"
                  >
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                    Save Global Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="categories">
              <Card className="border-brand-gold/20 shadow-xl rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline italic">Treatment Categories</CardTitle>
                  <CardDescription>Manage the sections and their order on your services page.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="flex gap-4 items-end">
                    <div className="flex-1 space-y-2">
                      <Label className="text-[10px] uppercase tracking-widest">Category Name</Label>
                      <Input 
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="e.g. Skin Rejuvenation"
                        className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold"
                      />
                    </div>
                    <div className="w-24 space-y-2">
                      <Label className="text-[10px] uppercase tracking-widest">Order</Label>
                      <Input 
                        type="number"
                        value={newCategoryOrder}
                        onChange={(e) => setNewCategoryOrder(e.target.value)}
                        className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold"
                      />
                    </div>
                    <Button 
                      onClick={handleAddCategory}
                      className="bg-brand-navy text-white rounded-none uppercase tracking-widest text-[10px] px-8 py-6"
                    >
                      <Plus className="w-4 h-4 mr-2" /> Add
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {sortedCategories.map((cat) => (
                      <div key={cat.id} className="flex items-center justify-between p-4 bg-white border border-brand-gold/10 shadow-sm">
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-2">
                            <ArrowUp01 className="w-4 h-4 text-brand-gold/60" />
                            <Input 
                              type="number"
                              className="w-16 h-8 text-xs font-mono rounded-none border-brand-gold/20"
                              value={cat.displayOrder || 0}
                              onChange={(e) => handleUpdateCategoryOrder(cat.id, e.target.value)}
                            />
                          </div>
                          <div className="flex items-center gap-3">
                            <Tag className="w-4 h-4 text-brand-gold" />
                            <span className="font-headline text-lg">{cat.name}</span>
                          </div>
                        </div>
                        <Button 
                          onClick={() => handleDeleteCategory(cat.id)}
                          variant="ghost" 
                          className="text-brand-rose hover:bg-brand-rose/10 h-8 w-8 p-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    {sortedCategories.length === 0 && (
                      <div className="text-center py-12 border-2 border-dashed border-brand-gold/10 text-muted-foreground italic text-sm">
                        No categories defined.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  }

  // Auth/Not Admin UI
  if (user && !isAdmin) {
    return (
      <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20 flex items-center justify-center">
        <div className="container mx-auto px-6 max-w-md">
          <Card className="border-brand-gold/20 shadow-2xl rounded-none p-4">
            <CardHeader className="text-center">
              <AlertCircle className="w-10 h-10 text-brand-rose mx-auto mb-4" />
              <CardTitle className="text-2xl font-headline">Setup Required</CardTitle>
              <CardDescription>You are logged in via Google, but this account is not yet an administrator.</CardDescription>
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
              </div>
              <Button onClick={handleLogout} variant="ghost" className="w-full text-brand-navy hover:text-brand-rose text-[10px] uppercase tracking-widest font-bold">Sign Out</Button>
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
            <CardDescription>Authorize using your Google Account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <Alert variant="destructive" className="rounded-none">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription className="text-[10px]">{error}</AlertDescription>
              </Alert>
            )}
            <Button 
              onClick={handleGoogleLogin}
              disabled={isLoggingIn}
              className="w-full py-8 bg-brand-navy text-white hover:bg-brand-gold rounded-none uppercase tracking-[0.3em] text-xs transition-all flex items-center justify-center gap-4"
            >
              {isLoggingIn ? <Loader2 className="animate-spin" /> : <Chrome className="w-5 h-5" />}
              Sign in with Google
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
