'use client';

import { ReactNode } from 'react';
import { useAppSelector } from '@/app/lib/hooks';
import { useGetUserByTokenQuery } from '@/app/lib/services/authApi';
import { getFromLocalStorage } from '../lib/utils';

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const tokenFromStore = useAppSelector((state) => state.auth.token);
  const tokenFromLocalStorage = getFromLocalStorage('token');

  useGetUserByTokenQuery(undefined, {
    skip: !(tokenFromStore || tokenFromLocalStorage),
  });

  return <>{children}</>;
}
