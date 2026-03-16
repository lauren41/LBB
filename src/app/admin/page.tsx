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
  Upload, GripVertical
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from '@/hooks/use-toast';
import { doc, setDoc, collection, writeBatch } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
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
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className="flex items-center justify-between p-3 bg-white border border-brand-rose/10 hover:border-brand-gold/50 transition-colors mb-2"
    >
      <div className="flex items-center gap-4 flex-1">
        <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-2 text-muted-foreground hover:text-brand-gold">
          <GripVertical className="w-5 h-5" />
        </button>
        <div className="relative w-12 h-12 bg-brand-cream border border-brand-rose/20 shrink-0">
           <Image 
             src={item.imageURL || item.headshotURL || item.afterImageURL || item.image || '/placeholder.png'} 
             alt="" fill className="object-cover" 
           />
        </div>
        <div className="min-w-0">
          <p className="font-headline text-sm leading-tight truncate">{item.title || item.name}</p>
          <p className="text-[10px] uppercase tracking-widest text-brand-rose font-bold truncate">
            {item.category || item.price || item.title || 'Live Content'}
          </p>
        </div>
      </div>
      <Button variant="ghost" onClick={() => onDelete(colName, id, item.title || item.name)} className="text-brand-rose hover:bg-brand-rose/10">
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}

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
    if (!db || !window.confirm("This will add all default services, providers, products, and gallery items to your database. Continue?")) return;
    setIsSeeding(true);
    try {
      // Seed Categories
      const catNames = Array.from(new Set(staticServices.map(s => s.category)));
      for (const [idx, name] of catNames.entries()) {
        if (!categories?.find(c => c.name === name)) {
          await setDoc(doc(collection(db, 'categories')), { name, displayOrder: idx, type: 'service' });
        }
      }

      // Seed Services
      for (const [idx, s] of staticServices.entries()) {
        await setDoc(doc(collection(db, 'services')), {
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
        await setDoc(doc(collection(db, 'providers')), {
          name: p.name,
          title: p.title,
          bio: p.bio,
          headshotURL: p.image,
          displayOrder: idx
        });
      }

      // Seed Products
      for (const [idx, pr] of staticProducts.entries()) {
        await setDoc(doc(collection(db, 'products')), {
          name: pr.name,
          description: pr.description,
          imageURL: pr.image,
          displayOrder: idx
        });
      }

      // Seed Gallery
      for (const [idx, g] of staticGallery.entries()) {
        await setDoc(doc(collection(db, 'galleryItems')), {
          title: g.title,
          category: g.category,
          description: g.description,
          afterImageURL: g.image,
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
      setError(err.message || 'Failed to sign in.');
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
              <p className="text-sm text-muted-foreground">Manage your luxury clinical content.</p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="border-brand-rose text-brand-rose rounded-none uppercase tracking-widest text-[10px]">
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </Button>
          </div>

          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="bg-brand-navy/5 p-1 rounded-none border border-brand-gold/10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 h-auto">
              <TabsTrigger value="overview" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Overview
              </TabsTrigger>
              <TabsTrigger value="settings" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Branding
              </TabsTrigger>
              <TabsTrigger value="categories" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Categories
              </TabsTrigger>
              <TabsTrigger value="services" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Treatments
              </TabsTrigger>
              <TabsTrigger value="providers" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Team
              </TabsTrigger>
              <TabsTrigger value="products" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Products
              </TabsTrigger>
              <TabsTrigger value="gallery" className="rounded-none py-3 data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[9px] font-bold">
                Gallery
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-brand-rose shadow-xl rounded-none">
                  <CardHeader>
                    <CardTitle className="text-2xl font-headline italic">Management Status</CardTitle>
                    <CardDescription>Live counts for your clinical content.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="p-4 bg-white border border-brand-rose/20 text-center">
                      <p className="text-2xl font-headline text-brand-gold">{services?.length || 0}</p>
                      <p className="text-[9px] uppercase tracking-widest font-bold mt-2">Services</p>
                    </div>
                    <div className="p-4 bg-white border border-brand-rose/20 text-center">
                      <p className="text-2xl font-headline text-brand-gold">{providers?.length || 0}</p>
                      <p className="text-[9px] uppercase tracking-widest font-bold mt-2">Team</p>
                    </div>
                    <div className="p-4 bg-white border border-brand-rose/20 text-center">
                      <p className="text-2xl font-headline text-brand-gold">{products?.length || 0}</p>
                      <p className="text-[9px] uppercase tracking-widest font-bold mt-2">Products</p>
                    </div>
                    <div className="p-4 bg-white border border-brand-rose/20 text-center">
                      <p className="text-2xl font-headline text-brand-gold">{gallery?.length || 0}</p>
                      <p className="text-[9px] uppercase tracking-widest font-bold mt-2">Gallery</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-brand-rose shadow-xl rounded-none">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline italic">Sync Data</CardTitle>
                    <CardDescription>Populate database from static files.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={handleSeedData} 
                      disabled={isSeeding}
                      className="w-full bg-brand-navy rounded-none uppercase tracking-widest text-[10px] py-6"
                    >
                      {isSeeding ? <Loader2 className="animate-spin mr-2" /> : <Database className="w-4 h-4 mr-2" />}
                      Sync Static Data to Live
                    </Button>
                    <p className="text-[9px] text-muted-foreground mt-4 italic text-center leading-relaxed">
                      Use this to recover original product lines and services into your editable database.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="settings">
              <Card className="border-brand-rose shadow-xl rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline italic">Global Configuration</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   <div className="space-y-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest">Company Name</Label>
                        <Input value={formConfig.companyName} onChange={(e) => setFormConfig({...formConfig, companyName: e.target.value})} className="rounded-none border-brand-gold/20" />
                      </div>
                      <div className="space-y-4">
                        <Label className="text-[10px] uppercase tracking-widest">Site Logo</Label>
                        <div className="border border-brand-gold/20 p-4 bg-white flex flex-col items-center">
                          <EditableImage 
                            collectionName="siteConfiguration" docId="singleton" fieldName="logoURL"
                            fallbackUrl={formConfig.logoURL || ''} alt="Logo" width={200} height={80} className="object-contain mb-4"
                          />
                          <p className="text-[9px] uppercase tracking-widest font-bold text-brand-gold">Click above to upload logo</p>
                        </div>
                      </div>
                   </div>
                   <div className="space-y-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest">Hero Title</Label>
                        <Textarea 
                          value={formConfig.heroTitle} onChange={(e) => setFormConfig({...formConfig, heroTitle: e.target.value})} 
                          className="rounded-none border-brand-gold/20 min-h-[100px]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-[10px] uppercase tracking-widest">Primary (Gold)</Label>
                          <Input value={formConfig.primaryColorHsl} onChange={(e) => setFormConfig({...formConfig, primaryColorHsl: e.target.value})} className="rounded-none" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] uppercase tracking-widest">Accent (Rose)</Label>
                          <Input value={formConfig.accentColorHsl} onChange={(e) => setFormConfig({...formConfig, accentColorHsl: e.target.value})} className="rounded-none" />
                        </div>
                      </div>
                      <Button onClick={handleSaveConfig} disabled={isSaving} className="w-full bg-brand-navy rounded-none uppercase tracking-widest py-6 mt-4">
                        {isSaving ? <Loader2 className="animate-spin mr-2" /> : null} Save Changes
                      </Button>
                   </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="categories">
              <Card className="border-brand-rose shadow-xl rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline italic">Treatment Categories</CardTitle>
                  <CardDescription>Drag to reorder sections on the services page.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex gap-4">
                    <Input value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="New Category Name" className="rounded-none" />
                    <Button onClick={handleAddCategory} className="bg-brand-navy rounded-none uppercase tracking-widest">Add</Button>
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

            {/* Dynamic Content Tabs with DND */}
            {['services', 'providers', 'products', 'galleryItems'].map((col) => {
              const items = col === 'services' ? sortedServices : col === 'providers' ? sortedProviders : col === 'products' ? sortedProducts : sortedGallery;
              const tabValue = col === 'galleryItems' ? 'gallery' : col;
              
              return (
                <TabsContent key={col} value={tabValue}>
                  <Card className="border-brand-rose shadow-xl rounded-none">
                    <CardHeader>
                      <CardTitle className="text-2xl font-headline italic capitalize">{tabValue}</CardTitle>
                      <CardDescription>Drag items to change their display order on the live site.</CardDescription>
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
                        <div className="py-20 text-center border-2 border-dashed border-brand-gold/10 text-muted-foreground italic text-sm">
                          No items found. Go to the Overview tab to sync data.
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
      <Card className="border-brand-rose shadow-2xl rounded-none p-4 max-w-md w-full">
        <CardHeader className="text-center">
          <Lock className="w-10 h-10 text-brand-navy mx-auto mb-4" />
          <CardTitle className="text-2xl font-headline">Secure Access</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGoogleLogin} disabled={isLoggingIn} className="w-full py-8 bg-brand-navy rounded-none flex gap-4 uppercase tracking-widest text-[10px]">
             {isLoggingIn ? <Loader2 className="animate-spin" /> : <Chrome className="w-5 h-5" />}
             Sign in with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
