
'use client';

import { useState } from 'react';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Pencil, Loader2, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditableTextProps {
  collectionName: string;
  docId: string;
  fieldName: string;
  fallbackValue: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  multiline?: boolean;
  style?: React.CSSProperties;
}

export function EditableText({
  collectionName,
  docId,
  fieldName,
  fallbackValue,
  className,
  tag: Tag = 'span',
  multiline = false,
  style,
}: EditableTextProps) {
  const { isAdmin } = useIsAdmin();
  const db = useFirestore();
  
  const [newValue, setNewValue] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const docRef = useMemoFirebase(() => {
    if (!db) return null;
    return doc(db, collectionName, docId);
  }, [db, collectionName, docId]);

  const { data: remoteData } = useDoc(docRef);
  const currentValue = remoteData?.[fieldName] || fallbackValue;

  const handleSave = async () => {
    if (!db || !docRef || !newValue) return;
    setIsSaving(true);
    try {
      await setDoc(docRef, { [fieldName]: newValue }, { merge: true });
      setIsOpen(false);
      setNewValue('');
    } catch (error) {
      console.error('Error saving text:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      setNewValue(currentValue);
    }
  };

  return (
    <div className={cn("relative group inline-block max-w-full", className)}>
      <Tag 
        className={cn(className, multiline && "whitespace-pre-wrap")} 
        style={style}
      >
        {currentValue}
      </Tag>
      
      {isAdmin && (
        <div className="absolute -top-1 -right-6 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <Popover open={isOpen} onOpenChange={handleOpenChange}>
            <PopoverTrigger asChild>
              <Button size="icon" variant="secondary" className="rounded-full shadow-lg border-brand-gold h-5 w-5 p-0">
                <Pencil className="w-2.5 h-2.5 text-brand-navy" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="bg-brand-cream border-brand-gold w-80 p-4">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/60">Edit {fieldName}</p>
                {multiline ? (
                  <Textarea
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold min-h-[100px]"
                  />
                ) : (
                  <Input
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="rounded-none border-brand-gold/30 focus-visible:ring-brand-gold"
                  />
                )}
                <div className="flex gap-2">
                  <Button 
                    onClick={handleSave} 
                    disabled={isSaving || !newValue}
                    className="flex-1 bg-brand-navy text-white hover:bg-brand-gold rounded-none uppercase tracking-widest text-[10px] h-8"
                  >
                    {isSaving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3 mr-1" />} Save
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    className="bg-white text-brand-navy border-brand-gold/30 hover:bg-brand-gold/10 rounded-none uppercase tracking-widest text-[10px] h-8 px-2"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      )}
    </div>
  );
}
