'use client';

import { useState, useEffect } from 'react';
import { User } from '@/types';
import {
  getCurrentUser,
  logoutUser,
  initializeStorage,
} from '@/lib/storage/localStorage';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      initializeStorage();
      const currentUser = getCurrentUser();
      setUser(currentUser);
      setLoading(false);
    });

    return () => cancelAnimationFrame(frameId);
  }, []);

  const logout = () => {
    logoutUser();
    setUser(null);
  };

  return {
    user,
    loading,
    isAuthenticated: Boolean(user),
    logout,
  };
}
