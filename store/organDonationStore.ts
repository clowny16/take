'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { OrganDonation, DonationStatus } from '@/types';
import { MOCK_ORGAN_DONATIONS } from '@/lib/mockData';

interface OrganDonationState {
  donations: OrganDonation[];
  register: (donation: OrganDonation) => void;
  updateStatus: (id: string, status: DonationStatus) => void;
  getByPatient: (patientId: string) => OrganDonation[];
}

export const useOrganDonationStore = create<OrganDonationState>()(
  persist(
    (set, get) => ({
      donations: MOCK_ORGAN_DONATIONS,
      register: (donation) => set(s => ({ donations: [donation, ...s.donations] })),
      updateStatus: (id, status) => set(s => ({ donations: s.donations.map(d => d.id === id ? { ...d, status } : d) })),
      getByPatient: (patientId) => get().donations.filter(d => d.patientId === patientId),
    }),
    { name: 'hosapp-organ-donations' }
  )
);
