import { generateId } from './utils';
import { User, Bed, BloodBankItem, Department } from '@/types';

export const DEPARTMENTS: Department[] = [
  { id: '1', name: 'Cardiology', description: 'Heart and blood vessel conditions' },
  { id: '2', name: 'Neurology', description: 'Nervous system disorders' },
  { id: '3', name: 'Orthopedics', description: 'Bone and joint care' },
  { id: '4', name: 'Oncology', description: 'Cancer treatment' },
  { id: '5', name: 'Pediatrics', description: 'Child healthcare' },
  { id: '6', name: 'General Medicine', description: 'Primary healthcare and internal medicine' },
];

export const MOCK_USERS: User[] = [
  {
    id: 'u-admin-1',
    email: 'admin@hosapp.com',
    name: 'Admin User',
    role: 'ADMIN',
    phone: '+1234567890',
    dateOfBirth: '1980-01-01',
    gender: 'Other',
    bloodGroup: 'O+',
  },
  {
    id: 'u-doc-1',
    email: 'doctor@hosapp.com',
    name: 'Dr. Sarah Connor',
    role: 'DOCTOR',
    department: 'Cardiology',
    specialization: 'Interventional Cardiology',
    experience: 15,
    isAvailable: true,
    phone: '+1987654321',
    dateOfBirth: '1975-05-12',
    gender: 'Female',
    bloodGroup: 'A+',
  },
  {
    id: 'u-pat-1',
    email: 'patient@hosapp.com',
    name: 'John Doe',
    role: 'PATIENT',
    phone: '+1122334455',
    dateOfBirth: '1990-08-24',
    gender: 'Male',
    bloodGroup: 'B+',
    address: '123 Main St, Cityville',
    emergencyContact: 'Jane Doe (+1555555555)',
    allergies: 'Penicillin',
  }
];

export const MOCK_BEDS: Bed[] = Array.from({ length: 50 }).map((_, i) => {
  let type: 'GENERAL' | 'PRIVATE' | 'ICU' | 'EMERGENCY' = 'GENERAL';
  let ward = 'West Wing';
  if (i < 10) { type = 'ICU'; ward = 'Critical Care'; }
  else if (i < 20) { type = 'PRIVATE'; ward = 'East Wing'; }
  else if (i < 30) { type = 'EMERGENCY'; ward = 'Ground Floor'; }

  return {
    id: `bed-${i + 1}`,
    bedNumber: `${type.charAt(0)}${i + 1}`,
    ward,
    type,
    status: 'AVAILABLE'
  };
});

export const MOCK_BLOOD_BANK: BloodBankItem[] = [
  { bloodGroup: 'A+', unitsAvailable: 12, lastUpdated: new Date().toISOString() },
  { bloodGroup: 'A-', unitsAvailable: 5, lastUpdated: new Date().toISOString() },
  { bloodGroup: 'B+', unitsAvailable: 20, lastUpdated: new Date().toISOString() },
  { bloodGroup: 'B-', unitsAvailable: 2, lastUpdated: new Date().toISOString() },
  { bloodGroup: 'O+', unitsAvailable: 35, lastUpdated: new Date().toISOString() },
  { bloodGroup: 'O-', unitsAvailable: 8, lastUpdated: new Date().toISOString() },
  { bloodGroup: 'AB+', unitsAvailable: 6, lastUpdated: new Date().toISOString() },
  { bloodGroup: 'AB-', unitsAvailable: 1, lastUpdated: new Date().toISOString() },
];

export const MOCK_APPOINTMENTS: any[] = [];
export const MOCK_BLOOD_REQUESTS: any[] = [];
export const MOCK_LAB_REPORTS: any[] = [];
export const MOCK_NOTIFICATIONS: any[] = [];
export const MOCK_ORGAN_DONATIONS: any[] = [];

export const generateTimeSlots = () => {
  const slots = [];
  for (let i = 9; i <= 17; i++) {
    slots.push(`${i.toString().padStart(2, '0')}:00`);
    slots.push(`${i.toString().padStart(2, '0')}:30`);
  }
  return slots;
};
