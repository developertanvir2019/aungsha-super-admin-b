'use client';

import { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/lib/store';
import { initializeTokenStore } from '@/lib/api-client';
import { AuthLoader } from './auth/auth-loader';

export function Providers({ children }: { children: ReactNode }) {
  // Ensure tokens are loaded before child data hooks run.
  initializeTokenStore();

  return (
    <Provider store={store}>
      <AuthLoader>{children}</AuthLoader>
    </Provider>
  );
}
