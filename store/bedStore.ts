'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Bed } from '@/types';
import { MOCK_BEDS } from '@/lib/mockData';

interface BedState {
  beds: Bed[];
  admitPatient: (bedId: string, patientName: string, patientId: string, diagnosis: string, notes: string) => void;
  dischargePatient: (bedId: string) => void;
  setMaintenance: (bedId: string) => void;
  updateBed: (bedId: string, data: Partial<Bed>) => void;
}

export const useBedStore = create<BedState>()(
  persist(
    (set) => ({
      beds: MOCK_BEDS,
      admitPatient: (bedId, patientName, patientId, diagnosis, notes) =>
        set(s => ({ beds: s.beds.map(b => b.id === bedId ? { ...b, status: 'OCCUPIED', patientName, patientId, admittedAt: new Date().toISOString(), diagnosis, notes, dischargedAt: undefined } : b) })),
      dischargePatient: (bedId) =>
        set(s => ({ beds: s.beds.map(b => b.id === bedId ? { ...b, status: 'AVAILABLE', patientName: undefined, patientId: undefined, admittedAt: undefined, diagnosis: undefined, notes: undefined, dischargedAt: new Date().toISOString() } : b) })),
      setMaintenance: (bedId) =>
        set(s => ({ beds: s.beds.map(b => b.id === bedId ? { ...b, status: 'MAINTENANCE' } : b) })),
      updateBed: (bedId, data) =>
        set(s => ({ beds: s.beds.map(b => b.id === bedId ? { ...b, ...data } : b) })),
    }),
    { name: 'hosapp-beds' }
  )
);
