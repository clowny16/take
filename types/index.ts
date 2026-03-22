export type Role = 'PATIENT' | 'DOCTOR' | 'ADMIN';
export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'RESCHEDULED';
export type BedType = 'ICU' | 'GENERAL' | 'EMERGENCY' | 'PRIVATE';
export type BedStatus = 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE';
export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type LabReportStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DELIVERED';
export type DonationStatus = 'REGISTERED' | 'UNDER_REVIEW' | 'APPROVED' | 'COMPLETED';
export type Urgency = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type OrganType = 'KIDNEY' | 'LIVER' | 'HEART' | 'LUNGS' | 'PANCREAS' | 'CORNEA' | 'BONE_MARROW' | 'SKIN' | 'OTHER';
export type BloodBankEntry = BloodBankItem;

export interface Department {
  id: string;
  name: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: Role;
  phone: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  address?: string;
  profileImage?: string;
  bloodGroup?: BloodGroup;
  allergies?: string;
  emergencyContact?: string;
  medicalHistory?: string;
  specialization?: string;
  department?: string;
  licenseNumber?: string;
  qualification?: string;
  experience?: number;
  consultationFee?: number;
  isAvailable?: boolean;
  workingDays?: string[];
  workingHoursStart?: string;
  workingHoursEnd?: string;
  bio?: string;
  rating?: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  doctorDepartment: string;
  date: string;
  timeSlot: string;
  status: AppointmentStatus;
  reason: string;
  notes: string;
  type: 'IN_PERSON' | 'TELEMEDICINE';
  consultationFee: number;
  createdAt: string;
}

export interface Bed {
  id: string;
  bedNumber: string;
  ward: string;
  floor?: number;
  type: BedType;
  status: BedStatus;
  features?: string[];
  patientName?: string;
  patientId?: string;
  admittedAt?: string;
  dischargedAt?: string;
  diagnosis?: string;
  notes?: string;
}

export interface BloodBankItem {
  bloodGroup: BloodGroup;
  unitsAvailable: number;
  unitsReserved?: number;
  donorCount?: number;
  lastUpdated: string;
}

export interface BloodRequest {
  id: string;
  patientName: string;
  bloodGroup: BloodGroup;
  units: number;
  urgency: Urgency;
  hospital: string;
  contactPhone: string;
  status: 'PENDING' | 'FULFILLED' | 'REJECTED';
  requestedAt: string;
}

export interface LabReport {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  testName: string;
  testCategory: 'BLOOD' | 'URINE' | 'XRAY' | 'MRI' | 'CT' | 'OTHER';
  status: LabReportStatus;
  result: string;
  normalRange: string;
  remarks: string;
  orderedAt: string;
  completedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'APPOINTMENT' | 'LAB_REPORT' | 'EMERGENCY' | 'SYSTEM' | 'BLOOD';
  isRead: boolean;
  link: string;
  createdAt: string;
}

export interface OrganDonation {
  id: string;
  patientId: string;
  patientName: string;
  organs: string[];
  status: DonationStatus;
  registeredAt: string;
  emergencyContact: string;
  notes: string;
}

export interface DoctorSchedule {
  id: string;
  doctorId: string;
  date: string;
  slots: { time: string; isBooked: boolean; appointmentId?: string }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: string;
}
