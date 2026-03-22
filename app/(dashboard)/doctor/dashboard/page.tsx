'use client';
import { useAuthStore } from '@/store/authStore';
import { useAppointmentStore } from '@/store/appointmentStore';
import { useLabReportStore } from '@/store/labReportStore';
import StatCard from '@/components/shared/StatCard';
import { Calendar, Users, FileText, Activity, ArrowRight, UserCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getStatusColor, formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function DoctorDashboard() {
  const { currentUser } = useAuthStore();
  const { getByDoctor } = useAppointmentStore();
  const labReports = useLabReportStore(s => s.reports.filter(r => r.doctorId === currentUser?.id));

  if (!currentUser) return null;

  const appointments = getByDoctor(currentUser.id);
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppts = appointments.filter(a => a.date.startsWith(todayStr));
  
  const pendingReports = labReports.filter(r => r.status === 'PENDING' || r.status === 'IN_PROGRESS').length;
  const totalPatients = new Set(appointments.map(a => a.patientId)).size;

  const recentAppts = appointments.filter(a => a.status === 'PENDING' || a.status === 'CONFIRMED').slice(0, 5);

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-heading font-bold tracking-tight">Welcome, {currentUser.name}</h2>
          <p className="text-muted-foreground">Here is your overview for today.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Appointments Today"
          value={todayAppts.length}
          icon={<Calendar size={24} className="text-blue-600" />}
          color="bg-blue-100 dark:bg-blue-900/30"
        />
        <StatCard 
          title="Total Patients"
          value={totalPatients}
          icon={<Users size={24} className="text-cyan-600" />}
          color="bg-cyan-100 dark:bg-cyan-900/30"
        />
        <StatCard 
          title="Pending Reports"
          value={pendingReports}
          icon={<FileText size={24} className="text-orange-600" />}
          color="bg-orange-100 dark:bg-orange-900/30"
        />
        <StatCard 
          title="Availability"
          value="Active"
          icon={<UserCheck size={24} className="text-emerald-600" />}
          color="bg-emerald-100 dark:bg-emerald-900/30"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Upcoming Appointments</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/doctor/appointments">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAppts.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No upcoming appointments.</p>
              ) : (
                recentAppts.map(apt => (
                  <div key={apt.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/40 border border-border/50">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {apt.patientName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{apt.patientName}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(apt.date)} at {apt.timeSlot}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(apt.status)} variant="outline">
                      {apt.status}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Button variant="outline" className="justify-start h-12" asChild>
              <Link href="/doctor/schedule"><Activity className="mr-3 h-5 w-5 text-indigo-500" /> Manage Schedule</Link>
            </Button>
            <Button variant="outline" className="justify-start h-12" asChild>
              <Link href="/doctor/lab-reports"><FileText className="mr-3 h-5 w-5 text-orange-500" /> Review Pending Labs</Link>
            </Button>
            <Button variant="outline" className="justify-start h-12" asChild>
              <Link href="/doctor/patients"><Users className="mr-3 h-5 w-5 text-cyan-500" /> View Patient List</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
