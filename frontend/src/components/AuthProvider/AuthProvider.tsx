'use client';

import { useEffect, type ReactNode } from 'react';
import { useAuthStore } from '@/lib/store/authStore';
import type { User } from '@/types/blog';

interface AuthProviderProps {
  children: ReactNode;
  initialUser: User | null;
}

export function AuthProvider({ children, initialUser }: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    setUser(initialUser);
  }, [initialUser, setUser]);

  return <>{children}</>;
}
