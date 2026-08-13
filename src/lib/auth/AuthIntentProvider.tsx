'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { useRouter } from 'next/navigation';

export type AuthIntent = 
  | { type: 'SAVE_SET'; setId: string }
  | { type: 'CREATE_COLLECTION'; name: string }
  | { type: 'ADD_TO_COLLECTION'; collectionId: string; setId: string }
  | { type: 'BECOME_MEMBER' }
  | null;

interface AuthIntentContextType {
  requireAuth: (intent: AuthIntent) => void;
  clearIntent: () => void;
}

const AuthIntentContext = createContext<AuthIntentContextType | undefined>(undefined);
const INTENT_STORAGE_KEY = 'mode_auth_intent';

export function AuthIntentProvider({ children }: { children: React.ReactNode }) {
  const { user, toggleFavouriteSet, createCollection, addSetToCollection } = useAuth();
  const router = useRouter();
  const [hasProcessed, setHasProcessed] = useState(false);

  // Expose function to trigger auth for an intent
  const requireAuth = (intent: AuthIntent) => {
    if (user) {
      // User is already logged in, just execute it directly!
      executeIntent(intent);
      return;
    }
    
    // Save intent and redirect
    if (intent) {
      localStorage.setItem(INTENT_STORAGE_KEY, JSON.stringify(intent));
    }
    router.push('/login');
  };

  const clearIntent = () => {
    localStorage.removeItem(INTENT_STORAGE_KEY);
  };

  const executeIntent = async (intent: AuthIntent) => {
    if (!intent) return;
    try {
      switch (intent.type) {
        case 'SAVE_SET':
          await toggleFavouriteSet(intent.setId);
          break;
        case 'CREATE_COLLECTION':
          await createCollection(intent.name);
          break;
        case 'ADD_TO_COLLECTION':
          await addSetToCollection(intent.collectionId, intent.setId);
          break;
        case 'BECOME_MEMBER':
          router.push('/membership');
          break;
      }
    } catch (e) {
      console.error('Failed to execute intent', e);
    }
  };

  // Process intent on login
  useEffect(() => {
    if (user && !hasProcessed) {
      const stored = localStorage.getItem(INTENT_STORAGE_KEY);
      if (stored) {
        try {
          const intent = JSON.parse(stored) as AuthIntent;
          executeIntent(intent);
          clearIntent();
        } catch (e) {
          console.error('Failed to parse intent');
        }
      }
      setHasProcessed(true);
    }
  }, [user, hasProcessed]);

  return (
    <AuthIntentContext.Provider value={{ requireAuth, clearIntent }}>
      {children}
    </AuthIntentContext.Provider>
  );
}

export function useAuthIntent() {
  const context = useContext(AuthIntentContext);
  if (context === undefined) {
    throw new Error('useAuthIntent must be used within AuthIntentProvider');
  }
  return context;
}
