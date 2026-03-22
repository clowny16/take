import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, formatDistanceToNow, isToday, isFuture } from 'date-fns';
import { nanoid } from 'nanoid';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const generateId = () => nanoid(8);

export const formatDate = (date: string) => format(new Date(date), 'dd MMM yyyy');
export const formatDateTime = (date: string) => format(new Date(date), 'dd MMM yyyy, h:mm a');
export const timeAgo = (date: string) => formatDistanceToNow(new Date(date), { addSuffix: true });
export const isTodayDate = (date: string) => isToday(new Date(date));
export const isFutureDate = (date: string) => isFuture(new Date(date));

export const getStatusColor = (status: string): string => {
  const map: Record<string, string> = {
    PENDING: 'bg-blue-100 text-blue-700',
    CONFIRMED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-red-100 text-red-700',
    COMPLETED: 'bg-gray-100 text-gray-600',
    RESCHEDULED: 'bg-purple-100 text-purple-700',
    AVAILABLE: 'bg-green-100 text-green-700',
    OCCUPIED: 'bg-red-100 text-red-700',
    MAINTENANCE: 'bg-yellow-100 text-yellow-700',
    IN_PROGRESS: 'bg-amber-100 text-amber-700',
    DELIVERED: 'bg-teal-100 text-teal-700',
    FULFILLED: 'bg-green-100 text-green-700',
    REJECTED: 'bg-red-100 text-red-700',
    CRITICAL: 'bg-red-100 text-red-800 font-bold',
    HIGH: 'bg-orange-100 text-orange-700',
    MEDIUM: 'bg-amber-100 text-amber-700',
    LOW: 'bg-green-100 text-green-700',
    REGISTERED: 'bg-blue-100 text-blue-700',
    UNDER_REVIEW: 'bg-purple-100 text-purple-700',
    APPROVED: 'bg-green-100 text-green-700',
  };
  return map[status] ?? 'bg-gray-100 text-gray-700';
};

export const getBloodGroupColor = (units: number): string => {
  if (units < 5) return 'text-red-600 bg-red-50 border-red-200';
  if (units < 20) return 'text-amber-600 bg-amber-50 border-amber-200';
  return 'text-green-600 bg-green-50 border-green-200';
};

export const calculateAge = (dateOfBirth: string): number => {
  const today = new Date();
  const birth = new Date(dateOfBirth);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
};
