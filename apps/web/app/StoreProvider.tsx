'use client';

import { Provider } from 'react-redux';
import { ReactNode, useRef } from 'react';
import { AppStore, makeStore } from '@/app/lib/store';
import AuthProvider from './providers/AuthProvider';

export default function Providers({ children }: { children: ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return (
    <Provider store={storeRef.current}>
      <AuthProvider>
        {children}
      </AuthProvider>
    </Provider>
  );
}