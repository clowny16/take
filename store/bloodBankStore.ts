'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BloodBankEntry, BloodGroup, BloodRequest } from '@/types';
import { MOCK_BLOOD_BANK, MOCK_BLOOD_REQUESTS } from '@/lib/mockData';

interface BloodBankState {
  inventory: BloodBankEntry[];
  requests: BloodRequest[];
  updateUnits: (bloodGroup: BloodGroup, units: number) => void;
  addRequest: (req: BloodRequest) => void;
  fulfillRequest: (id: string) => void;
  rejectRequest: (id: string) => void;
}

export const useBloodBankStore = create<BloodBankState>()(
  persist(
    (set) => ({
      inventory: MOCK_BLOOD_BANK,
      requests: MOCK_BLOOD_REQUESTS,
      updateUnits: (bloodGroup, units) =>
        set(s => ({ inventory: s.inventory.map(i => i.bloodGroup === bloodGroup ? { ...i, unitsAvailable: units, lastUpdated: new Date().toISOString() } : i) })),
      addRequest: (req) => set(s => ({ requests: [req, ...s.requests] })),
      fulfillRequest: (id) => set(s => ({ requests: s.requests.map(r => r.id === id ? { ...r, status: 'FULFILLED' } : r) })),
      rejectRequest: (id) => set(s => ({ requests: s.requests.map(r => r.id === id ? { ...r, status: 'REJECTED' } : r) })),
    }),
    { name: 'hosapp-blood-bank' }
  )
);
