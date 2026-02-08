'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAppSelector } from '../lib/hooks';
import { getFromLocalStorage } from '../lib/utils';

const PUBLIC_ROUTES = ['/auth/login', '/auth/signup'];

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const token =
    useAppSelector((state) => state.auth.token) ??
    getFromLocalStorage('token');

  useEffect(() => {
    const isPublicRoute = PUBLIC_ROUTES.some((route) =>
      pathname?.startsWith(route),
    );

    if (!token && !isPublicRoute) {
      router.push('/auth/login');
    }

    if (token && isPublicRoute) {
      router.push('/');
    }
  }, [token, pathname, router]);

  return <>{children}</>;
}
