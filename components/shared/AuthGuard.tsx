'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Role } from '@/types';

export default function AuthGuard({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: Role[] }) {
  const { isAuthenticated, currentUser } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login');
      return;
    }
    if (allowedRoles && currentUser && !allowedRoles.includes(currentUser.role)) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, currentUser, router, allowedRoles]);

  if (!isAuthenticated) return null;
  return <>{children}</>;
}
