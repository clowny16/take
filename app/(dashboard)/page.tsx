'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

export default function DashboardRootPage() {
  const { currentUser } = useAuthStore();
  const router = useRouter();
  useEffect(() => {
    if (currentUser?.role === 'PATIENT') router.replace('/patient/dashboard');
    else if (currentUser?.role === 'DOCTOR') router.replace('/doctor/dashboard');
    else if (currentUser?.role === 'ADMIN') router.replace('/admin/dashboard');
  }, [currentUser, router]);
  return null;
}
