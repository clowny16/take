'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Appointment, AppointmentStatus } from '@/types';
import { MOCK_APPOINTMENTS } from '@/lib/mockData';

interface AppointmentState {
  appointments: Appointment[];
  addAppointment: (apt: Appointment) => void;
  updateStatus: (id: string, status: AppointmentStatus, notes?: string) => void;
  cancelAppointment: (id: string) => void;
  rescheduleAppointment: (id: string, date: string, timeSlot: string) => void;
  getByPatient: (patientId: string) => Appointment[];
  getByDoctor: (doctorId: string) => Appointment[];
}

export const useAppointmentStore = create<AppointmentState>()(
  persist(
    (set, get) => ({
      appointments: MOCK_APPOINTMENTS,
      addAppointment: (apt) => set(s => ({ appointments: [apt, ...s.appointments] })),
      updateStatus: (id, status, notes) =>
        set(s => ({ appointments: s.appointments.map(a => a.id === id ? { ...a, status, notes: notes ?? a.notes } : a) })),
      cancelAppointment: (id) =>
        set(s => ({ appointments: s.appointments.map(a => a.id === id ? { ...a, status: 'CANCELLED' } : a) })),
      rescheduleAppointment: (id, date, timeSlot) =>
        set(s => ({ appointments: s.appointments.map(a => a.id === id ? { ...a, date, timeSlot, status: 'RESCHEDULED' } : a) })),
      getByPatient: (patientId) => get().appointments.filter(a => a.patientId === patientId),
      getByDoctor: (doctorId) => get().appointments.filter(a => a.doctorId === doctorId),
    }),
    { name: 'hosapp-appointments' }
  )
);
