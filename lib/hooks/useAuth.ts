'use client';

import { useState, useEffect, useCallback } from 'react';
import { User } from '@/types';
import {
  getCurrentUser,
  logoutUser,
  initializeStorage,
  updateUserProfile,
  changePassword,
  USER_UPDATED_EVENT,
} from '@/lib/storage/localStorage';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      initializeStorage();
      refresh();
      setLoading(false);
    });

    const handleSync = () => {
      refresh();
    };

    window.addEventListener(USER_UPDATED_EVENT, handleSync);
    window.addEventListener('storage', handleSync);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener(USER_UPDATED_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, [refresh]);

  const logout = () => {
    logoutUser();
    setUser(null);
  };

  const updateProfile = (data: { fullName?: string; username?: string; bio?: string }) => {
    const updated = updateUserProfile(data);
    if (updated) setUser(updated);
    return updated;
  };

  const updatePassword = (oldPassword: string, newPassword: string) => {
    return changePassword(oldPassword, newPassword);
  };

  return {
    user,
    loading,
    isAuthenticated: Boolean(user),
    logout,
    refresh,
    updateProfile,
    updatePassword,
  };
}
