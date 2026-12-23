import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import {
  CmsWebsiteContent,
  DEFAULT_CMS_CONTENT,
  MediaAsset,
  checkIsAdminUser,
  fetchPublishedMedia,
  fetchWebsiteContent,
} from '../lib/cmsService';
import { auth, googleProvider } from '../lib/firebase';

interface CmsContextValue {
  content: CmsWebsiteContent;
  mediaAssets: MediaAsset[];
  loadingContent: boolean;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  refreshContent: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | undefined>(undefined);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<CmsWebsiteContent>(DEFAULT_CMS_CONTENT);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [loadingContent, setLoadingContent] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const refreshContent = useCallback(async () => {
    setLoadingContent(true);
    try {
      const [loadedContent, loadedMedia] = await Promise.all([
        fetchWebsiteContent(),
        fetchPublishedMedia(),
      ]);
      setContent(loadedContent);
      setMediaAssets(loadedMedia);
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    void refreshContent();
  }, [refreshContent]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const adminStatus = await checkIsAdminUser(
          nextUser.uid,
          nextUser.email,
          nextUser.emailVerified
        );
        setIsAdmin(adminStatus);
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  return (
    <CmsContext.Provider
      value={{
        content,
        mediaAssets,
        loadingContent,
        user,
        authReady,
        isAdmin,
        refreshContent,
        signInWithGoogle,
        signOutUser,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return ctx;
}
