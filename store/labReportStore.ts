'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { LabReport, LabReportStatus } from '@/types';
import { MOCK_LAB_REPORTS } from '@/lib/mockData';

interface LabReportState {
  reports: LabReport[];
  addReport: (report: LabReport) => void;
  updateReport: (id: string, data: Partial<LabReport>) => void;
  updateStatus: (id: string, status: LabReportStatus) => void;
  getByPatient: (patientId: string) => LabReport[];
}

export const useLabReportStore = create<LabReportState>()(
  persist(
    (set, get) => ({
      reports: MOCK_LAB_REPORTS,
      addReport: (report) => set(s => ({ reports: [report, ...s.reports] })),
      updateReport: (id, data) => set(s => ({ reports: s.reports.map(r => r.id === id ? { ...r, ...data } : r) })),
      updateStatus: (id, status) => set(s => ({ reports: s.reports.map(r => r.id === id ? { ...r, status, completedAt: status === 'COMPLETED' ? new Date().toISOString() : r.completedAt } : r) })),
      getByPatient: (patientId) => get().reports.filter(r => r.patientId === patientId),
    }),
    { name: 'hosapp-lab-reports' }
  )
);
