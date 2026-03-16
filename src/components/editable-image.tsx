
'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { useFirestore, useDoc, useMemoFirebase, useStorage } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Pencil, Loader2, Upload, Link as LinkIcon, Image as ImageIcon, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditableImageProps extends Omit<ImageProps, 'src'> {
  collectionName: string;
  docId: string;
  fieldName: string;
  fallbackUrl: string;
}

export function EditableImage({
  collectionName,
  docId,
  fieldName,
  fallbackUrl,
  className,
  alt,
  ...props
}: EditableImageProps) {
  const { isAdmin } = useIsAdmin();
  const db = useFirestore();
  const storage = useStorage();
  
  const [newUrl, setNewUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const docRef = useMemoFirebase(() => {
    if (!db) return null;
    return doc(db, collectionName, docId);
  }, [db, collectionName, docId]);

  const { data: remoteData } = useDoc(docRef);
  
  // Explicitly check for null (set to None) or empty string vs undefined (not yet in database)
  const isExplicitlyNone = remoteData && fieldName in remoteData && (remoteData[fieldName] === null || remoteData[fieldName] === '');
  
  const currentUrl = isExplicitlyNone 
    ? null 
    : (remoteData?.[fieldName] || fallbackUrl || null);

  const handleSaveUrl = async () => {
    if (!db || !docRef || !newUrl) return;
    setIsSaving(true);
    try {
      await setDoc(docRef, { [fieldName]: newUrl }, { merge: true });
      setIsOpen(false);
      setNewUrl('');
    } catch (error) {
      console.error('Error saving image URL:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpload = async () => {
    if (!db || !storage || !docRef || !uploadFile) return;
    setIsSaving(true);
    try {
      const storageRef = ref(storage, `site-uploads/${collectionName}/${docId}/${fieldName}_${Date.now()}`);
      const snapshot = await uploadBytes(storageRef, uploadFile);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      await setDoc(docRef, { [fieldName]: downloadURL }, { merge: true });
      setIsOpen(false);
      setUploadFile(null);
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearImage = async () => {
    if (!db || !docRef) return;
    setIsSaving(true);
    try {
      // Set field to null to represent 'None' explicitly
      await setDoc(docRef, { [fieldName]: null }, { merge: true });
      setIsOpen(false);
    } catch (error) {
      console.error('Error clearing image:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadFile(e.target.files[0]);
    }
  };

  return (
    <div className="relative group w-full h-full min-h-[50px]">
      {currentUrl ? (
        <Image
          {...props}
          src={currentUrl}
          alt={alt || "Med Spa Image"}
          className={cn(className, "transition-opacity duration-300")}
        />
      ) : (
        <div className={cn(
          "flex flex-col items-center justify-center w-full h-full bg-brand-cream/50 border-2 border-dashed border-brand-gold/10 text-muted-foreground",
          className
        )}>
          {isAdmin ? (
            <>
              <ImageIcon className="w-6 h-6 mb-2 opacity-20" />
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-30">No Image (Set to None)</span>
            </>
          ) : null}
        </div>
      )}
      
      {isAdmin && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button size="icon" variant="secondary" className="rounded-full shadow-lg border border-brand-gold h-8 w-8 bg-white hover:bg-brand-cream">
                <Pencil className="w-3.5 h-3.5 text-brand-navy" />
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-brand-cream border-brand-gold sm:max-w-[425px] rounded-none">
              <DialogHeader>
                <DialogTitle className="font-headline italic text-2xl">Manage Image</DialogTitle>
              </DialogHeader>
              
              <Tabs defaultValue="url" className="w-full mt-4">
                <TabsList className="grid w-full grid-cols-2 rounded-none bg-brand-navy/5 p-1 h-auto">
                  <TabsTrigger value="url" className="rounded-none data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[10px] py-2">
                    <LinkIcon className="w-3 h-3 mr-2" /> URL
                  </TabsTrigger>
                  <TabsTrigger value="upload" className="rounded-none data-[state=active]:bg-brand-gold data-[state=active]:text-white uppercase tracking-widest text-[10px] py-2">
                    <Upload className="w-3 h-3 mr-2" /> Upload
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="url" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Direct Link</p>
                    <Input
                      placeholder="https://images.unsplash.com/..."
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold"
                    />
                  </div>
                  {newUrl && (
                    <div className="relative aspect-video w-full overflow-hidden border border-brand-gold/20">
                      <img src={newUrl} alt="Preview" className="object-cover w-full h-full" />
                    </div>
                  )}
                  <Button 
                    onClick={handleSaveUrl} 
                    disabled={isSaving || !newUrl}
                    className="w-full bg-brand-navy text-white hover:bg-brand-gold rounded-none uppercase tracking-widest text-[10px] py-6"
                  >
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Update via URL'}
                  </Button>
                </TabsContent>
                
                <TabsContent value="upload" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Choose File</p>
                    <div className="flex items-center justify-center w-full">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-brand-gold/30 cursor-pointer hover:bg-brand-navy/5 transition-colors">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                          <Upload className="w-8 h-8 mb-3 text-brand-gold" />
                          <p className="text-[10px] uppercase tracking-widest font-bold text-brand-navy truncate max-w-full">
                            {uploadFile ? uploadFile.name : 'Select an image'}
                          </p>
                        </div>
                        <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                      </label>
                    </div>
                  </div>
                  <Button 
                    onClick={handleUpload} 
                    disabled={isSaving || !uploadFile}
                    className="w-full bg-brand-navy text-white hover:bg-brand-gold rounded-none uppercase tracking-widest text-[10px] py-6"
                  >
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Upload & Update'}
                  </Button>
                </TabsContent>
              </Tabs>
              
              <div className="mt-8 pt-4 border-t border-brand-gold/10">
                <Button 
                  onClick={handleClearImage} 
                  variant="outline"
                  disabled={isSaving}
                  className="w-full border-brand-rose text-brand-rose hover:bg-brand-rose/10 rounded-none uppercase tracking-widest text-[10px]"
                >
                  <Trash2 className="w-3.5 h-3.5 mr-2" /> Remove Image (Set to None)
                </Button>
              </div>

              <DialogFooter className="mt-4 pt-2">
                <p className="text-[9px] text-center text-muted-foreground italic w-full">
                  Setting to 'None' will hide the image even if a default is available.
                </p>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
}
