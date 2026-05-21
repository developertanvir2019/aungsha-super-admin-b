'use client';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { LogOut, Loader2 } from 'lucide-react';

export function LogoutButton({ className }: { className?: string }) {
  const { logout, isLogoutLoading } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <Button
      variant='ghost'
      size='sm'
      onClick={handleLogout}
      disabled={isLogoutLoading}
      className={className}
    >
      {isLogoutLoading ? (
        <Loader2 className='w-4 h-4 animate-spin mr-2' />
      ) : (
        <LogOut className='w-4 h-4 mr-2' />
      )}
      {isLogoutLoading ? 'Signing out...' : 'Logout'}
    </Button>
  );
}
