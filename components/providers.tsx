'use client';

import { ReactNode, useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/lib/store';
import { initializeTokenStore } from '@/lib/api-client';
import { AuthLoader } from './auth/auth-loader';

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    initializeTokenStore();
  }, []);

  return (
    <Provider store={store}>
      <AuthLoader>{children}</AuthLoader>
    </Provider>
  );
}
