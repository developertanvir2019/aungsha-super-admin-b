'use client';

import { ReactNode, useEffect } from 'react';
import { useGetCurrentUserQuery } from '@/features/auth/auth-api';
import { getAccessToken } from '@/lib/api-client';
import { Loader2 } from 'lucide-react';

export function AuthLoader({ children }: { children: ReactNode }) {
  const hasToken = typeof window !== 'undefined' && Boolean(getAccessToken());
  const { isLoading, isError } = useGetCurrentUserQuery(undefined, {
    skip: !hasToken,
  });

  if (hasToken && isLoading) {
    return (
      <div className='flex h-screen w-screen items-center justify-center bg-background'>
        <div className='flex flex-col items-center gap-2'>
          <Loader2 className='h-8 w-8 animate-spin text-primary' />
          <p className='text-sm text-muted-foreground'>Initializing session...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
