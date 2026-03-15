
'use client';

import { useUser, useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';

export function useIsAdmin() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();

  const adminDocRef = useMemoFirebase(() => {
    if (!user || !db) return null;
    return doc(db, 'roles_admin', user.uid);
  }, [user, db]);

  const { data: adminData, isLoading: isAdminDocLoading } = useDoc(adminDocRef);

  return {
    isAdmin: !!adminData,
    isLoading: isUserLoading || isAdminDocLoading,
  };
}
