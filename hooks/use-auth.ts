'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { useLogoutMutation } from '@/features/auth/auth-api';
import { clearAuthState } from '@/features/auth/auth-slice';
import { clearTokens } from '@/lib/api-client';

export function useAuth() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const [logout, { isLoading: isLogoutLoading }] = useLogoutMutation();

  const handleLogout = useCallback(async () => {
    try {
      await logout().unwrap();
    } catch {
      // Ignore and still clear client session
    } finally {
      clearTokens();
      dispatch(clearAuthState());
      router.replace('/login');
    }
  }, [dispatch, logout, router]);

  return {
    isAuthenticated: auth.isAuthenticated,
    user: auth.user,
    logout: handleLogout,
    isLogoutLoading,
  };
}
