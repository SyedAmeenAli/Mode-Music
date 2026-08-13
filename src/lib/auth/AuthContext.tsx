'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserCollection } from '../../types/user';
import { env, isSupabaseConfigured } from '../../config/env';
import { createClient } from '../supabase/browser';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string) => Promise<void>;
  signup: (email: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => void;
  // Favourites
  toggleFavouriteSet: (setId: string) => Promise<void>;
  isFavourite: (setId: string) => boolean;
  // Collections
  createCollection: (name: string) => Promise<string>; // returns id
  deleteCollection: (id: string) => Promise<void>;
  addSetToCollection: (collectionId: string, setId: string) => Promise<void>;
  removeSetFromCollection: (collectionId: string, setId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'mode_auth_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      if (isSupabaseConfigured) {
        const supabase = createClient();
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session) {
          // Fetch profile
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();

          // Fetch favs
          const { data: favs } = await supabase
            .from('favourites')
            .select('set_slug')
            .eq('user_id', session.user.id);
            
          // Fetch collections
          const { data: cols } = await supabase
            .from('collections')
            .select('*')
            .eq('user_id', session.user.id);

          setUser({
            id: session.user.id,
            email: session.user.email || '',
            displayName: profile?.display_name || session.user.email?.split('@')[0],
            createdAt: profile?.created_at || new Date().toISOString(),
            membership: { tier: 'free', state: 'active' }, // Fallback for now
            favouriteSetIds: favs?.map(f => f.set_slug) || [],
            collections: cols?.map(c => ({ id: c.id, name: c.name, createdAt: c.created_at, setIds: [] })) || [],
            followedArtistIds: []
          });
        }
      } else {
        try {
          const stored = localStorage.getItem(AUTH_STORAGE_KEY);
          if (stored) {
            setUser(JSON.parse(stored));
          }
        } catch (e) {
          console.error('Failed to parse user from local storage');
        }
      }
      setIsLoading(false);
    }
    
    loadUser();

    if (isSupabaseConfigured) {
      const supabase = createClient();
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!session) {
          setUser(null);
        } else {
          loadUser();
        }
      });
      return () => subscription.unsubscribe();
    }
  }, []);

  const saveUser = (u: User | null) => {
    setUser(u);
    if (u) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(u));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  const login = async (email: string) => {
    setIsLoading(true);
    if (isSupabaseConfigured) {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: 'password123' // Temporary for drop-in replacement since we only ask for email in UI currently, UI might need actual password field later
      });
      if (error) {
        setIsLoading(false);
        throw error;
      }
      // state changes via onAuthStateChange
    } else {
      await new Promise(r => setTimeout(r, 800)); // Simulate network
      // For mock, we just create/load a dummy user
      const dummyUser: User = {
        id: 'user-001',
        email,
        displayName: email.split('@')[0],
        createdAt: new Date().toISOString(),
        membership: { tier: 'free', state: 'active' },
        favouriteSetIds: [],
        collections: [],
        followedArtistIds: []
      };
      saveUser(dummyUser);
      setIsLoading(false);
    }
  };

  const signup = async (email: string, name: string) => {
    setIsLoading(true);
    if (isSupabaseConfigured) {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password: 'password123',
        options: {
          data: {
            display_name: name,
          }
        }
      });
      if (error) {
        setIsLoading(false);
        throw error;
      }
      
      // Auto create profile
      if (data.user) {
        await supabase.from('profiles').insert({
          id: data.user.id,
          display_name: name,
        });
      }
    } else {
      await new Promise(r => setTimeout(r, 800));
      const newUser: User = {
        id: 'user-' + Date.now(),
        email,
        displayName: name,
        createdAt: new Date().toISOString(),
        membership: { tier: 'free', state: 'active' },
        favouriteSetIds: [],
        collections: [],
        followedArtistIds: []
      };
      saveUser(newUser);
      setIsLoading(false);
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      const supabase = createClient();
      await supabase.auth.signOut();
      setUser(null);
    } else {
      saveUser(null);
    }
  };

  const updateUser = (data: Partial<User>) => {
    if (!user) return;
    saveUser({ ...user, ...data });
  };

  const toggleFavouriteSet = async (setId: string) => {
    if (!user) return;
    const isFav = user.favouriteSetIds.includes(setId);
    const newFavs = isFav 
      ? user.favouriteSetIds.filter(id => id !== setId)
      : [...user.favouriteSetIds, setId];
    
    // Optimistic UI
    updateUser({ favouriteSetIds: newFavs });

    if (isSupabaseConfigured) {
      const supabase = createClient();
      if (isFav) {
        await supabase.from('favourites').delete().match({ user_id: user.id, set_slug: setId });
      } else {
        await supabase.from('favourites').insert({ user_id: user.id, set_slug: setId });
      }
    } else {
      // Simulate DB delay
      await new Promise(r => setTimeout(r, 300));
    }
  };

  const isFavourite = (setId: string) => {
    if (!user) return false;
    return user.favouriteSetIds.includes(setId);
  };

  const createCollection = async (name: string): Promise<string> => {
    if (!user) throw new Error('Not logged in');
    
    if (isSupabaseConfigured) {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('collections')
        .insert({ user_id: user.id, name })
        .select()
        .single();
        
      if (error) throw error;
      
      const newCol: UserCollection = {
        id: data.id,
        name: data.name,
        createdAt: data.created_at,
        setIds: []
      };
      updateUser({ collections: [...user.collections, newCol] });
      return data.id;
    } else {
      await new Promise(r => setTimeout(r, 400));
      const newId = 'col-' + Date.now();
      const newCol: UserCollection = {
        id: newId,
        name,
        createdAt: new Date().toISOString(),
        setIds: []
      };
      updateUser({ collections: [...user.collections, newCol] });
      return newId;
    }
  };

  const deleteCollection = async (id: string) => {
    if (!user) return;
    
    // Optimistic UI
    updateUser({ collections: user.collections.filter(c => c.id !== id) });
    
    if (isSupabaseConfigured) {
      const supabase = createClient();
      await supabase.from('collections').delete().eq('id', id);
    } else {
      await new Promise(r => setTimeout(r, 300));
    }
  };

  const addSetToCollection = async (collectionId: string, setId: string) => {
    if (!user) return;
    
    const collections = user.collections.map(c => {
      if (c.id === collectionId && !c.setIds.includes(setId)) {
        return { ...c, setIds: [...c.setIds, setId] };
      }
      return c;
    });
    
    // Optimistic UI
    updateUser({ collections });
    
    if (isSupabaseConfigured) {
      const supabase = createClient();
      await supabase.from('collection_sets').insert({ collection_id: collectionId, set_slug: setId });
    } else {
      await new Promise(r => setTimeout(r, 300));
    }
  };

  const removeSetFromCollection = async (collectionId: string, setId: string) => {
    if (!user) return;
    
    const collections = user.collections.map(c => {
      if (c.id === collectionId) {
        return { ...c, setIds: c.setIds.filter(id => id !== setId) };
      }
      return c;
    });
    
    // Optimistic UI
    updateUser({ collections });
    
    if (isSupabaseConfigured) {
      const supabase = createClient();
      await supabase.from('collection_sets').delete().match({ collection_id: collectionId, set_slug: setId });
    } else {
      await new Promise(r => setTimeout(r, 300));
    }
  };

  return (
    <AuthContext.Provider value={{
      user, isLoading, login, signup, logout, updateUser,
      toggleFavouriteSet, isFavourite,
      createCollection, deleteCollection, addSetToCollection, removeSetFromCollection
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
