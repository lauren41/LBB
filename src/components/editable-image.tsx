
'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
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
import { Pencil, Loader2, Image as ImageIcon } from 'lucide-react';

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
  const [newUrl, setNewUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const docRef = useMemoFirebase(() => {
    if (!db) return null;
    return doc(db, collectionName, docId);
  }, [db, collectionName, docId]);

  const { data: remoteData } = useDoc(docRef);
  const currentUrl = remoteData?.[fieldName] || fallbackUrl;

  const handleSave = async () => {
    if (!db || !docRef || !newUrl) return;
    setIsSaving(true);
    try {
      await setDoc(docRef, { [fieldName]: newUrl }, { merge: true });
      setIsOpen(false);
    } catch (error) {
      console.error('Error saving image:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="relative group w-full h-full">
      <Image
        {...props}
        src={currentUrl}
        alt={alt}
        className={className}
      />
      
      {isAdmin && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button size="icon" variant="secondary" className="rounded-full shadow-lg border-brand-gold">
                <Pencil className="w-4 h-4 text-brand-navy" />
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-brand-cream border-brand-gold">
              <DialogHeader>
                <DialogTitle className="font-headline italic">Edit Image URL</DialogTitle>
              </DialogHeader>
              <div className="py-4 space-y-4">
                <p className="text-xs text-muted-foreground">Enter a new image URL to update this section across the site.</p>
                <Input
                  placeholder="https://..."
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="rounded-none border-brand-gold/30"
                />
                {newUrl && (
                  <div className="relative aspect-video w-full overflow-hidden border border-brand-gold/20">
                    <img src={newUrl} alt="Preview" className="object-cover w-full h-full" />
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button 
                  onClick={handleSave} 
                  disabled={isSaving || !newUrl}
                  className="bg-brand-navy text-white hover:bg-brand-gold rounded-none uppercase tracking-widest text-[10px]"
                >
                  {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Update Image'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
}
