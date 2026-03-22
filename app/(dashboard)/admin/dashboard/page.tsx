'use client';
import { useAuthStore } from '@/store/authStore';
import { useBedStore } from '@/store/bedStore';
import { useBloodBankStore } from '@/store/bloodBankStore';
import { useAppointmentStore } from '@/store/appointmentStore';
import StatCard from '@/components/shared/StatCard';
import { BedDouble, Droplet, Users, Stethoscope, ArrowRight, ActivitySquare } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MOCK_USERS } from '@/lib/mockData';
import Link from 'next/link';

export default function AdminDashboard() {
  const { currentUser } = useAuthStore();
  const { beds } = useBedStore();
  const { requests } = useBloodBankStore();
  const { appointments } = useAppointmentStore();

  if (!currentUser || currentUser.role !== 'ADMIN') return null;

  const availableBeds = beds.filter(b => b.status === 'AVAILABLE').length;
  const urgentBloodReq = requests.filter(r => r.urgency === 'CRITICAL' && r.status === 'PENDING').length;
  const totalDoctors = MOCK_USERS.filter(u => u.role === 'DOCTOR').length;
  const totalPatients = MOCK_USERS.filter(u => u.role === 'PATIENT').length;

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-heading font-bold tracking-tight">System Overview</h2>
          <p className="text-muted-foreground">Hospital management dashboard.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Available Beds"
          value={availableBeds}
          subtitle={`Out of ${beds.length} total beds`}
          icon={<BedDouble size={24} className="text-emerald-600" />}
          color="bg-emerald-100 dark:bg-emerald-900/30"
        />
        <StatCard 
          title="Critical Blood Requests"
          value={urgentBloodReq}
          icon={<Droplet size={24} className="text-red-600" />}
          color="bg-red-100 dark:bg-red-900/30"
        />
        <StatCard 
          title="Active Doctors"
          value={totalDoctors}
          icon={<Stethoscope size={24} className="text-blue-600" />}
          color="bg-blue-100 dark:bg-blue-900/30"
        />
        <StatCard 
          title="Registered Patients"
          value={totalPatients}
          icon={<Users size={24} className="text-purple-600" />}
          color="bg-purple-100 dark:bg-purple-900/30"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2" asChild>
              <Link href="/admin/beds">
                <BedDouble className="w-6 h-6 text-emerald-600" />
                <span>Manage Beds</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2" asChild>
              <Link href="/admin/blood-bank">
                <Droplet className="w-6 h-6 text-red-600" />
                <span>Blood Bank</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2" asChild>
              <Link href="/admin/doctors">
                <Stethoscope className="w-6 h-6 text-blue-600" />
                <span>Doctors Directory</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2" asChild>
              <Link href="/admin/patients">
                <Users className="w-6 h-6 text-purple-600" />
                <span>Patients Directory</span>
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments.slice(0, 5).map(apt => (
                 <div key={apt.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/40 border border-border/50 text-sm">
                    <div>
                      <p className="font-medium">{apt.patientName} <span className="text-muted-foreground mr-1">with</span> {apt.doctorName}</p>
                      <p className="text-xs text-muted-foreground">{new Date(apt.date).toLocaleDateString()} at {apt.timeSlot}</p>
                    </div>
                    <div className="text-xs font-semibold px-2 py-1 bg-card rounded-md border">
                      {apt.status}
                    </div>
                 </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4" asChild>
              <Link href="/admin/analytics">View Full Analytics <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
