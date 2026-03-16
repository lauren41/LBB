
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
import { Textarea } from '@/components/ui/textarea';
import { 
  Lock, LogOut, Loader2, ShieldCheck, AlertCircle, Chrome, 
  Settings, Tag, Trash2, Database,
  Stethoscope, Users, ShoppingBag, Image as ImageIcon,
  Upload
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from '@/hooks/use-toast';
import { doc, setDoc, collection } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Image from 'next/image';
import { services as staticServices, providers as staticProviders, productLines as staticProducts, galleryItems as staticGallery } from '@/lib/data';
import { EditableImage } from '@/components/editable-image';

export default function AdminPage() {
  const auth = useAuth();
  const db = useFirestore();
  const { user, isUserLoading: isAuthLoading } = useUser();
  const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Data Fetching
  const configRef = useMemoFirebase(() => db ? doc(db, 'siteConfiguration', 'singleton') : null, [db]);
  const categoriesRef = useMemoFirebase(() => db ? collection(db, 'categories') : null, [db]);
  const servicesRef = useMemoFirebase(() => db ? collection(db, 'services') : null, [db]);
  const providersRef = useMemoFirebase(() => db ? collection(db, 'providers') : null, [db]);
  const productsRef = useMemoFirebase(() => db ? collection(db, 'products') : null, [db]);
  const galleryRef = useMemoFirebase(() => db ? collection(db, 'galleryItems') : null, [db]);

  const { data: config } = useDoc(configRef);
  const { data: categories } = useCollection(categoriesRef);
  const { data: services } = useCollection(servicesRef);
  const { data: providers } = useCollection(providersRef);
  const { data: products } = useCollection(productsRef);
  const { data: gallery } = useCollection(galleryRef);

  // Form States
  const [formConfig, setFormConfig] = useState<any>({
    companyName: '',
    logoURL: '',
    heroTitle: '',
    heroImageURL: '',
    primaryColorHsl: '',
    accentColorHsl: '',
    mangomintCompanyId: '',
  });

  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryOrder, setNewCategoryOrder] = useState('0');

  useEffect(() => {
    if (config) {
      setFormConfig({
        companyName: config.companyName || 'Lauren Bays Beauty',
        logoURL: config.logoURL || '',
        heroTitle: config.heroTitle || '',
        heroImageURL: config.heroImageURL || '',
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
      toast({ title: "Settings saved", description: "Global configuration and homepage hero updated successfully." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error saving", description: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddCategory = () => {
    if (!categoriesRef || !newCategoryName.trim()) return;
    addDocumentNonBlocking(categoriesRef, {
      name: newCategoryName.trim(),
      type: 'service',
      displayOrder: parseInt(newCategoryOrder) || 0,
    });
    setNewCategoryName('');
    setNewCategoryOrder('0');
  };

  const handleUpdateOrder = (colName: string, id: string, order: string) => {
    if (!db) return;
    const numericOrder = parseInt(order);
    if (isNaN(numericOrder)) return;
    updateDocumentNonBlocking(doc(db, colName, id), { displayOrder: numericOrder });
  };

  const handleDelete = (colName: string, id: string, title: string) => {
    if (!db || !window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    deleteDocumentNonBlocking(doc(db, colName, id));
    toast({ title: "Item deleted", description: `"${title}" has been removed.` });
  };

  const handleSeedData = async () => {
    if (!db || !window.confirm("This will add all default services, providers, and products to your database. Continue?")) return;
    setIsSeeding(true);
    try {
      // Seed Categories
      const catNames = Array.from(new Set(staticServices.map(s => s.category)));
      for (const [idx, name] of catNames.entries()) {
        if (!categories?.find(c => c.name === name)) {
          addDocumentNonBlocking(collection(db, 'categories'), { name, displayOrder: idx, type: 'service' });
        }
      }

      // Seed Services
      for (const [idx, s] of staticServices.entries()) {
        addDocumentNonBlocking(collection(db, 'services'), {
          title: s.title,
          category: s.category,
          price: s.price,
          description: s.description,
          benefits: s.benefits,
          imageURL: s.image,
          displayOrder: idx
        });
      }

      // Seed Providers
      for (const [idx, p] of staticProviders.entries()) {
        addDocumentNonBlocking(collection(db, 'providers'), {
          name: p.name,
          title: p.title,
          bio: p.bio,
          headshotURL: p.image,
          displayOrder: idx
        });
      }

      // Seed Products
      for (const [idx, pr] of staticProducts.entries()) {
        addDocumentNonBlocking(collection(db, 'products'), {
          name: pr.name,
          description: pr.description,
          imageURL: pr.image,
          displayOrder: idx
        });
      }

      toast({ title: "Data seeded", description: "Default content has been added to your database." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error seeding", description: err.message });
    } finally {
      setIsSeeding(false);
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
      if (err.code === 'auth/popup-closed-by-user') {
        setError('The login window was closed before finishing.');
      } else {
        setError(err.message || 'Failed to sign in with Google.');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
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
    const sortedServices = [...(services || [])].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const sortedProviders = [...(providers || [])].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const sortedProducts = [...(products || [])].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const sortedGallery = [...(gallery || [])].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

    return (
      <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-headline italic text-brand-navy">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">Central management for Lauren Bays Beauty.</p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="border-brand-rose text-brand-rose rounded-none uppercase tracking-widest text-[10px]">
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </Button>
          </div>

          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="bg-brand-navy/5 p-1 rounded-none border border-brand-gold/10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 h-auto">
              <TabsTrigger value="overview" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                <ShieldCheck className="w-4 h-4 mr-2 hidden sm:inline" /> Overview
              </TabsTrigger>
              <TabsTrigger value="settings" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                <Settings className="w-4 h-4 mr-2 hidden sm:inline" /> Global
              </TabsTrigger>
              <TabsTrigger value="categories" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                <Tag className="w-4 h-4 mr-2 hidden sm:inline" /> Categories
              </TabsTrigger>
              <TabsTrigger value="services" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                <Stethoscope className="w-4 h-4 mr-2 hidden sm:inline" /> Treatments
              </TabsTrigger>
              <TabsTrigger value="providers" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                <Users className="w-4 h-4 mr-2 hidden sm:inline" /> Team
              </TabsTrigger>
              <TabsTrigger value="products" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                <ShoppingBag className="w-4 h-4 mr-2 hidden sm:inline" /> Products
              </TabsTrigger>
              <TabsTrigger value="gallery" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                <ImageIcon className="w-4 h-4 mr-2 hidden sm:inline" /> Gallery
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-brand-rose shadow-xl rounded-none">
                  <CardHeader>
                    <CardTitle className="text-2xl font-headline italic">Management Overview</CardTitle>
                    <CardDescription>Quick links and status for your med spa content.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-white border border-brand-rose/20 text-center">
                      <p className="text-3xl font-headline text-brand-gold">{services?.length || 0}</p>
                      <p className="text-[10px] uppercase tracking-widest font-bold mt-2">Live Treatments</p>
                    </div>
                    <div className="p-6 bg-white border border-brand-rose/20 text-center">
                      <p className="text-3xl font-headline text-brand-gold">{providers?.length || 0}</p>
                      <p className="text-[10px] uppercase tracking-widest font-bold mt-2">Team Members</p>
                    </div>
                    <div className="p-6 bg-white border border-brand-rose/20 text-center">
                      <p className="text-3xl font-headline text-brand-gold">{products?.length || 0}</p>
                      <p className="text-[10px] uppercase tracking-widest font-bold mt-2">Product Lines</p>
                    </div>
                    <div className="p-6 bg-white border border-brand-rose/20 text-center">
                      <p className="text-3xl font-headline text-brand-gold">{gallery?.length || 0}</p>
                      <p className="text-[10px] uppercase tracking-widest font-bold mt-2">Gallery Items</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-brand-rose shadow-xl rounded-none">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline italic">Data Utilities</CardTitle>
                    <CardDescription>Setup your initial environment.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Alert className="rounded-none border-brand-gold/30 bg-brand-gold/5">
                      <Database className="h-4 w-4 text-brand-gold" />
                      <AlertTitle className="text-[10px] uppercase tracking-widest font-bold">Seed Database</AlertTitle>
                      <AlertDescription className="text-[11px] leading-relaxed">
                        Populate your live database with the medical-grade products and treatment defaults.
                      </AlertDescription>
                    </Alert>
                    <Button 
                      onClick={handleSeedData} 
                      disabled={isSeeding}
                      className="w-full bg-brand-navy rounded-none uppercase tracking-widest text-[10px] py-6"
                    >
                      {isSeeding ? <Loader2 className="animate-spin mr-2" /> : <Database className="w-4 h-4 mr-2" />}
                      Push Default Data to Live
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="settings">
              <Card className="border-brand-rose shadow-xl rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline italic">Global Configuration & Hero</CardTitle>
                  <CardDescription>Update your site-wide branding, homepage hero, and integration settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest">Company Name</Label>
                        <Input value={formConfig.companyName} onChange={(e) => setFormConfig({...formConfig, companyName: e.target.value})} className="rounded-none border-brand-gold/20" />
                      </div>
                      
                      <div className="space-y-4">
                        <Label className="text-[10px] uppercase tracking-widest">Site Logo</Label>
                        <div className="border-2 border-dashed border-brand-gold/20 p-8 flex flex-col items-center justify-center bg-white relative group">
                          <div className="relative w-48 h-24 mb-4">
                            <EditableImage 
                              collectionName="siteConfiguration"
                              docId="singleton"
                              fieldName="logoURL"
                              fallbackUrl={formConfig.logoURL || ''}
                              alt="Logo Preview"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <div className="flex flex-col items-center gap-2">
                            <div className="flex items-center gap-2 text-brand-gold">
                              <Upload className="w-4 h-4" />
                              <p className="text-[10px] uppercase tracking-widest font-bold">Click Logo to Upload</p>
                            </div>
                            <p className="text-[9px] text-muted-foreground italic">Preferred format: Transparent PNG or SVG</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label className="text-[10px] uppercase tracking-widest">Homepage Hero Image</Label>
                        <div className="border-2 border-dashed border-brand-gold/20 p-8 flex flex-col items-center justify-center bg-white relative group">
                          <div className="relative w-full aspect-video mb-4">
                            <EditableImage 
                              collectionName="siteConfiguration"
                              docId="singleton"
                              fieldName="heroImageURL"
                              fallbackUrl={formConfig.heroImageURL || ''}
                              alt="Hero Preview"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex flex-col items-center gap-2">
                            <div className="flex items-center gap-2 text-brand-gold">
                              <Upload className="w-4 h-4" />
                              <p className="text-[10px] uppercase tracking-widest font-bold">Click to Change Hero Image</p>
                            </div>
                            <p className="text-[9px] text-muted-foreground italic">Tip: Use "Remove Image" in the dialog to set to None.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest">Homepage Hero Title</Label>
                        <Textarea 
                          value={formConfig.heroTitle} 
                          onChange={(e) => setFormConfig({...formConfig, heroTitle: e.target.value})} 
                          className="rounded-none border-brand-gold/20 min-h-[120px]" 
                          placeholder="Your elevated clinical beauty message..."
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-[10px] uppercase tracking-widest">Primary Color (HSL)</Label>
                          <Input value={formConfig.primaryColorHsl} onChange={(e) => setFormConfig({...formConfig, primaryColorHsl: e.target.value})} className="rounded-none border-brand-gold/20" placeholder="45 70% 60%" />
                          <div className="h-4 w-full" style={{ backgroundColor: `hsl(${formConfig.primaryColorHsl})` }} />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] uppercase tracking-widest">Accent Color (HSL)</Label>
                          <Input value={formConfig.accentColorHsl} onChange={(e) => setFormConfig({...formConfig, accentColorHsl: e.target.value})} className="rounded-none border-brand-gold/20" placeholder="15 40% 65%" />
                          <div className="h-4 w-full" style={{ backgroundColor: `hsl(${formConfig.accentColorHsl})` }} />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest">Mangomint Company ID</Label>
                        <Input value={formConfig.mangomintCompanyId} onChange={(e) => setFormConfig({...formConfig, mangomintCompanyId: e.target.value})} className="rounded-none border-brand-gold/20" />
                      </div>
                    </div>
                  </div>
                  <Button onClick={handleSaveConfig} disabled={isSaving} className="w-full bg-brand-navy rounded-none uppercase tracking-widest py-8">
                    {isSaving ? <Loader2 className="animate-spin mr-2" /> : null} Save Global Settings & Hero
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="categories">
              <Card className="border-brand-rose shadow-xl rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline italic">Treatment Categories</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex gap-4">
                    <Input value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="Category Name" className="rounded-none" />
                    <Input value={newCategoryOrder} onChange={(e) => setNewCategoryOrder(e.target.value)} type="number" className="w-24 rounded-none" />
                    <Button onClick={handleAddCategory} className="bg-brand-navy rounded-none uppercase tracking-widest">Add</Button>
                  </div>
                  <div className="space-y-2">
                    {sortedCategories.map(cat => (
                      <div key={cat.id} className="flex items-center justify-between p-4 bg-white border border-brand-rose/10">
                        <div className="flex items-center gap-4">
                          <Input type="number" className="w-16 h-8 text-xs" value={cat.displayOrder || 0} onChange={(e) => handleUpdateOrder('categories', cat.id, e.target.value)} />
                          <span className="font-headline">{cat.name}</span>
                        </div>
                        <Button variant="ghost" onClick={() => handleDelete('categories', cat.id, cat.name)} className="text-brand-rose"><Trash2 className="w-4 h-4" /></Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Dynamic Content Tabs */}
            {['services', 'providers', 'products', 'galleryItems'].map((col) => {
              const items = col === 'services' ? sortedServices : col === 'providers' ? sortedProviders : col === 'products' ? sortedProducts : sortedGallery;
              return (
                <TabsContent key={col} value={col === 'galleryItems' ? 'gallery' : col}>
                  <Card className="border-brand-rose shadow-xl rounded-none">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl font-headline italic capitalize">{col === 'galleryItems' ? 'Gallery Items' : col}</CardTitle>
                        <CardDescription>Manage display order and visibility.</CardDescription>
                      </div>
                      <Button asChild variant="outline" className="rounded-none border-brand-gold text-brand-gold uppercase text-[10px] tracking-widest">
                        <a href={`/${col === 'galleryItems' ? 'gallery' : col}`}>Go to Live Page</a>
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {items.map((item: any) => (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-white border border-brand-rose/10 hover:border-brand-gold/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="flex flex-col items-center">
                              <Label className="text-[8px] uppercase tracking-tighter mb-1">Order</Label>
                              <Input 
                                type="number" 
                                className="w-16 h-8 text-xs text-center rounded-none" 
                                value={item.displayOrder || 0} 
                                onChange={(e) => handleUpdateOrder(col, item.id, e.target.value)} 
                              />
                            </div>
                            <div className="relative w-12 h-12 bg-brand-cream border border-brand-rose/20">
                               <Image 
                                 src={item.imageURL || item.headshotURL || item.afterImageURL || item.image || '/placeholder.png'} 
                                 alt="" fill className="object-cover" 
                               />
                            </div>
                            <div>
                              <p className="font-headline text-sm leading-tight">{item.title || item.name}</p>
                              <p className="text-[10px] uppercase tracking-widest text-brand-rose font-bold">{item.category || item.price || item.title || 'Live Content'}</p>
                            </div>
                          </div>
                          <Button variant="ghost" onClick={() => handleDelete(col, item.id, item.title || item.name)} className="text-brand-rose hover:bg-brand-rose/10">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      {items.length === 0 && (
                        <div className="py-20 text-center border-2 border-dashed border-brand-gold/10 text-muted-foreground italic text-sm">
                          No items found in your live database. Go to the "Overview" tab to seed initial data.
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </div>
    );
  }

  // Not Logged In UI
  return (
    <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20 flex items-center justify-center">
      <div className="container mx-auto px-6 max-w-md">
        <Card className="border-brand-rose shadow-2xl rounded-none p-4">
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
            {!isAdmin && user && (
              <Alert className="rounded-none border-brand-navy/20 bg-brand-navy/5">
                <ShieldCheck className="h-4 w-4 text-brand-navy" />
                <AlertTitle className="text-[10px] uppercase tracking-widest font-bold">Unauthorized Access</AlertTitle>
                <AlertDescription className="text-[11px] space-y-2">
                  <p>Your Google account is signed in, but you don't have administrative privileges.</p>
                  <div className="p-2 bg-white border border-brand-navy/10 flex items-center justify-between gap-2 overflow-hidden">
                    <code className="text-[10px] truncate">{user.uid}</code>
                  </div>
                  <p className="text-[9px] opacity-70 italic">Add this UID to your 'roles_admin' collection in the Firebase Console.</p>
                </AlertDescription>
              </Alert>
            )}
            <Button 
              onClick={handleGoogleLogin}
              disabled={isLoggingIn}
              className="w-full py-8 bg-brand-navy text-white hover:bg-brand-gold rounded-none uppercase tracking-[0.3em] text-xs transition-all flex items-center justify-center gap-4"
            >
              {isLoggingIn ? <Loader2 className="animate-spin" /> : <Chrome className="w-5 h-5" />}
              {user ? 'Switch Google Account' : 'Sign in with Google'}
            </Button>
            {user && (
              <Button onClick={handleLogout} variant="ghost" className="w-full text-brand-rose uppercase tracking-widest text-[9px] font-bold">
                Sign Out
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
