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
  Upload, GripVertical, CheckCircle2
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from '@/hooks/use-toast';
import { doc, setDoc, collection, writeBatch, deleteDoc } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Image from 'next/image';
import { services as staticServices, providers as staticProviders, productLines as staticProducts, galleryItems as staticGallery } from '@/lib/data';
import { EditableImage } from '@/components/editable-image';

// DND Kit Imports
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SortableItemProps {
  id: string;
  item: any;
  colName: string;
  onDelete: (col: string, id: string, name: string) => void;
}

function SortableItem({ id, item, colName, onDelete }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={cn(
        "flex items-center justify-between p-4 bg-white border mb-2 transition-all duration-200",
        isDragging ? "border-brand-gold shadow-2xl scale-[1.02]" : "border-brand-rose/10 hover:border-brand-gold/50 shadow-sm"
      )}
    >
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-2 text-muted-foreground hover:text-brand-gold transition-colors">
          <GripVertical className="w-5 h-5" />
        </button>
        <div className="relative w-14 h-14 bg-brand-cream border border-brand-rose/20 shrink-0 overflow-hidden">
           <Image 
             src={item.imageURL || item.headshotURL || item.afterImageURL || item.image || '/placeholder.png'} 
             alt="" fill className="object-cover" 
           />
        </div>
        <div className="min-w-0">
          <p className="font-headline text-base leading-tight truncate text-brand-navy">{item.title || item.name}</p>
          <p className="text-[9px] uppercase tracking-[0.2em] text-brand-rose font-bold truncate mt-1">
            {item.category || item.price || item.title || 'Live Item'}
          </p>
        </div>
      </div>
      <Button variant="ghost" size="icon" onClick={() => onDelete(colName, id, item.title || item.name)} className="text-brand-rose hover:bg-brand-rose/10 shrink-0">
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}

import { cn } from '@/lib/utils';

export default function AdminPage() {
  const auth = useAuth();
  const db = useFirestore();
  const { user, isUserLoading: isAuthLoading } = useUser();
  const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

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

  // DND Sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Form States
  const [formConfig, setFormConfig] = useState<any>({
    companyName: '',
    logoURL: '',
    heroTitle: '',
    heroImageURL: '',
    primaryColorHsl: '',
    accentColorHsl: '',
    backgroundColorHsl: '',
    mangomintCompanyId: '',
  });

  const [newCategoryName, setNewCategoryName] = useState('');

  useEffect(() => {
    if (config) {
      setFormConfig({
        companyName: config.companyName || 'Lauren Bays Beauty',
        logoURL: config.logoURL || '',
        heroTitle: config.heroTitle || '',
        heroImageURL: config.heroImageURL || '',
        primaryColorHsl: config.primaryColorHsl || '45 70% 60%',
        accentColorHsl: config.accentColorHsl || '15 40% 65%',
        backgroundColorHsl: config.backgroundColorHsl || '45 10% 97%',
        mangomintCompanyId: config.mangomintCompanyId || '470523',
      });
    }
  }, [config]);

  const handleSaveConfig = async () => {
    if (!configRef) return;
    setIsSaving(true);
    try {
      await setDoc(configRef, formConfig, { merge: true });
      toast({ title: "Settings saved", description: "Global configuration updated successfully." });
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
      displayOrder: (categories?.length || 0),
    });
    setNewCategoryName('');
    toast({ title: "Category added", description: `"${newCategoryName}" is now live.` });
  };

  const handleDragEnd = async (event: DragEndEvent, items: any[], collectionName: string) => {
    const { active, over } = event;
    if (!over || active.id === over.id || !db) return;

    const oldIndex = items.findIndex((i) => i.id === active.id);
    const newIndex = items.findIndex((i) => i.id === over.id);

    const newOrder = arrayMove(items, oldIndex, newIndex);
    
    // Batch update order
    const batch = writeBatch(db);
    newOrder.forEach((item, index) => {
      const ref = doc(db, collectionName, item.id);
      batch.update(ref, { displayOrder: index });
    });

    try {
      await batch.commit();
      toast({ title: "Order updated", description: "New display order saved successfully." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Update failed", description: err.message });
    }
  };

  const handleDelete = (colName: string, id: string, title: string) => {
    if (!db || !window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    deleteDocumentNonBlocking(doc(db, colName, id));
    toast({ title: "Item deleted", description: `"${title}" has been removed.` });
  };

  const handleSeedData = async () => {
    if (!db || !window.confirm("This will overwrite existing live content with the default clinical data. Continue?")) return;
    setIsSeeding(true);
    try {
      const batch = writeBatch(db);

      // Seed Site Config
      batch.set(doc(db, 'siteConfiguration', 'singleton'), {
        companyName: 'Lauren Bays Beauty',
        heroTitle: 'An elevated approach to clinical beauty, where every treatment plan is individually curated to achieve natural results.',
        heroImageURL: 'https://picsum.photos/seed/spring-spa-serenity/1920/1080',
        primaryColorHsl: '45 70% 60%',
        accentColorHsl: '15 40% 65%',
        backgroundColorHsl: '45 10% 97%',
        mangomintCompanyId: '470523'
      }, { merge: true });

      // Seed Categories (Idempotent by name)
      const catNames = Array.from(new Set(staticServices.map(s => s.category)));
      for (const [idx, name] of catNames.entries()) {
        const catId = name.toLowerCase().replace(/\s+/g, '-');
        batch.set(doc(db, 'categories', catId), { name, displayOrder: idx, type: 'service' }, { merge: true });
      }

      // Seed Services
      for (const [idx, s] of staticServices.entries()) {
        batch.set(doc(db, 'services', s.id), {
          title: s.title,
          category: s.category,
          price: s.price,
          description: s.description,
          benefits: s.benefits || [],
          imageURL: s.image || '',
          displayOrder: idx
        }, { merge: true });
      }

      // Seed Providers
      for (const [idx, p] of staticProviders.entries()) {
        batch.set(doc(db, 'providers', p.id), {
          name: p.name,
          title: p.title,
          bio: p.bio,
          headshotURL: p.image || '',
          displayOrder: idx
        }, { merge: true });
      }

      // Seed Products
      for (const [idx, pr] of staticProducts.entries()) {
        batch.set(doc(db, 'products', pr.id), {
          name: pr.name,
          description: pr.description,
          imageURL: pr.image || '',
          displayOrder: idx
        }, { merge: true });
      }

      // Seed Gallery
      for (const [idx, g] of staticGallery.entries()) {
        batch.set(doc(db, 'galleryItems', g.id), {
          title: g.title,
          category: g.category,
          description: g.description,
          afterImageURL: g.image || '',
          displayOrder: idx
        }, { merge: true });
      }

      await batch.commit();
      toast({ title: "Database Synced", description: "All clinical content has been populated successfully." });
    } catch (err: any) {
      toast({ variant: "destructive", title: "Sync failed", description: err.message });
    } finally {
      setIsSeeding(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) return;
    setIsLoggingIn(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      toast({ variant: "destructive", title: "Login failed", description: "Please ensure popups are enabled for this site." });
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
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-headline italic text-brand-navy">Management Suite</h1>
              <p className="text-sm text-muted-foreground mt-2">Curate your clinical aesthetic and medical-grade content.</p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="border-brand-rose text-brand-rose rounded-none uppercase tracking-[0.2em] text-[10px] font-bold h-12">
              <LogOut className="w-4 h-4 mr-2" /> End Session
            </Button>
          </div>

          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="bg-brand-navy/5 p-1 rounded-none border border-brand-gold/10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 h-auto gap-1">
              <TabsTrigger value="overview" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Overview
              </TabsTrigger>
              <TabsTrigger value="settings" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Branding
              </TabsTrigger>
              <TabsTrigger value="categories" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Structure
              </TabsTrigger>
              <TabsTrigger value="services" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Treatments
              </TabsTrigger>
              <TabsTrigger value="providers" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                The Team
              </TabsTrigger>
              <TabsTrigger value="products" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Products
              </TabsTrigger>
              <TabsTrigger value="gallery" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Artistry
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-brand-rose shadow-xl rounded-none">
                  <CardHeader>
                    <CardTitle className="text-2xl font-headline italic">Inventory Status</CardTitle>
                    <CardDescription>Real-time clinical content synchronization.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                      { label: 'Treatments', count: services?.length, icon: Stethoscope },
                      { label: 'Specialists', count: providers?.length, icon: Users },
                      { label: 'Medical Lines', count: products?.length, icon: ShoppingBag },
                      { label: 'Transformations', count: gallery?.length, icon: ImageIcon }
                    ].map((stat, i) => (
                      <div key={i} className="p-6 bg-white border border-brand-rose/20 text-center flex flex-col items-center">
                        <stat.icon className="w-5 h-5 text-brand-gold mb-3 opacity-50" />
                        <p className="text-3xl font-headline text-brand-navy">{stat.count || 0}</p>
                        <p className="text-[9px] uppercase tracking-widest font-bold mt-2 text-brand-rose">{stat.label}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-brand-gold shadow-xl rounded-none bg-brand-navy text-white">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline italic">Maintenance</CardTitle>
                    <CardDescription className="text-white/60">Initialize database from clinical files.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <Button 
                      onClick={handleSeedData} 
                      disabled={isSeeding}
                      className="w-full bg-brand-gold hover:bg-white hover:text-brand-navy rounded-none uppercase tracking-[0.2em] text-[10px] font-bold py-8 transition-all"
                    >
                      {isSeeding ? <Loader2 className="animate-spin mr-2" /> : <Database className="w-4 h-4 mr-2" />}
                      Sync Database Tables
                    </Button>
                    <div className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 italic text-[10px] leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-brand-gold" />
                      <p>Running sync will restore all default medical products and curated treatments if they were accidentally removed.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="settings">
              <Card className="border-brand-rose shadow-xl rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline italic">Branding & Global Identity</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-16">
                   <div className="space-y-8">
                      <div className="space-y-3">
                        <Label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Company Name</Label>
                        <Input value={formConfig.companyName} onChange={(e) => setFormConfig({...formConfig, companyName: e.target.value})} className="rounded-none border-brand-gold/30 h-12" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Practice Logo</Label>
                        <div className="border border-brand-gold/20 p-8 bg-brand-cream/30 flex flex-col items-center">
                          <EditableImage 
                            collectionName="siteConfiguration" docId="singleton" fieldName="logoURL"
                            fallbackUrl={formConfig.logoURL || ''} alt="Logo" width={220} height={100} className="object-contain mb-6"
                          />
                          <p className="text-[9px] uppercase tracking-widest font-bold text-brand-gold">Click above to upload clinical logo</p>
                        </div>
                      </div>
                   </div>
                   <div className="space-y-8">
                      <div className="space-y-3">
                        <Label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Hero Tagline</Label>
                        <Textarea 
                          value={formConfig.heroTitle} onChange={(e) => setFormConfig({...formConfig, heroTitle: e.target.value})} 
                          className="rounded-none border-brand-gold/30 min-h-[120px] leading-relaxed"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Primary (Gold)</Label>
                          <Input value={formConfig.primaryColorHsl} onChange={(e) => setFormConfig({...formConfig, primaryColorHsl: e.target.value})} className="rounded-none h-12" />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Accent (Rose)</Label>
                          <Input value={formConfig.accentColorHsl} onChange={(e) => setFormConfig({...formConfig, accentColorHsl: e.target.value})} className="rounded-none h-12" />
                        </div>
                      </div>
                      <Button onClick={handleSaveConfig} disabled={isSaving} className="w-full bg-brand-navy hover:bg-brand-gold text-white rounded-none uppercase tracking-[0.2em] font-bold py-8 mt-6 transition-all">
                        {isSaving ? <Loader2 className="animate-spin mr-2" /> : null} Save Practice Settings
                      </Button>
                   </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="categories">
              <Card className="border-brand-rose shadow-xl rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline italic">Page Structure</CardTitle>
                  <CardDescription>Define and reorder the classification sections for your treatments.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="flex gap-4 p-6 bg-brand-cream/30 border border-brand-gold/10">
                    <Input value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="e.g. Laser Treatments" className="rounded-none h-12" />
                    <Button onClick={handleAddCategory} className="bg-brand-navy text-white rounded-none uppercase tracking-widest px-8">Create</Button>
                  </div>
                  
                  <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={(e) => handleDragEnd(e, sortedCategories, 'categories')}>
                    <SortableContext items={sortedCategories.map(c => c.id)} strategy={verticalListSortingStrategy}>
                      <div className="space-y-2">
                        {sortedCategories.map(cat => (
                          <SortableItem key={cat.id} id={cat.id} item={{ ...cat, title: cat.name }} colName="categories" onDelete={handleDelete} />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                </CardContent>
              </Card>
            </TabsContent>

            {['services', 'providers', 'products', 'galleryItems'].map((col) => {
              const items = col === 'services' ? sortedServices : col === 'providers' ? sortedProviders : col === 'products' ? sortedProducts : sortedGallery;
              const tabLabels: Record<string, string> = {
                services: 'Treatments',
                providers: 'The Team',
                products: 'Medical Inventory',
                galleryItems: 'Clinical Artistry'
              };
              
              return (
                <TabsContent key={col} value={col === 'galleryItems' ? 'gallery' : col}>
                  <Card className="border-brand-rose shadow-xl rounded-none">
                    <CardHeader>
                      <CardTitle className="text-2xl font-headline italic">{tabLabels[col]}</CardTitle>
                      <CardDescription>Drag handles to rearrange how these items appear to your patients.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={(e) => handleDragEnd(e, items, col)}>
                        <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
                          <div className="space-y-2">
                            {items.map((item: any) => (
                              <SortableItem key={item.id} id={item.id} item={item} colName={col} onDelete={handleDelete} />
                            ))}
                          </div>
                        </SortableContext>
                      </DndContext>
                      {items.length === 0 && (
                        <div className="py-24 text-center border-2 border-dashed border-brand-gold/10 text-muted-foreground italic text-sm">
                          No items in this collection. Use the "Sync" tool in the Overview tab to populate.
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

  return (
    <div className="min-h-screen pt-40 pb-20 bg-brand-cream/20 flex items-center justify-center">
      <Card className="border-brand-rose shadow-2xl rounded-none p-6 max-w-md w-full">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-headline italic">Authorized Access</CardTitle>
          <CardDescription className="mt-2">Sign in to manage the clinical experience.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGoogleLogin} disabled={isLoggingIn} className="w-full py-8 bg-brand-navy hover:bg-brand-gold text-white rounded-none flex gap-4 uppercase tracking-[0.2em] text-[10px] font-bold transition-all">
             {isLoggingIn ? <Loader2 className="animate-spin" /> : <Chrome className="w-5 h-5" />}
             Authenticate via Google
          </Button>
          <p className="text-[9px] text-center text-muted-foreground mt-8 uppercase tracking-widest font-bold">
            Administrative privileges required
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
