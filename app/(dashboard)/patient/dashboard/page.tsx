'use client';
import { useAuthStore } from '@/store/authStore';
import { useAppointmentStore } from '@/store/appointmentStore';
import { useLabReportStore } from '@/store/labReportStore';
import { useNotificationStore } from '@/store/notificationStore';
import StatCard from '@/components/shared/StatCard';
import { Calendar, FlaskConical, Droplet, Bell, ArrowRight, Activity, Plus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getStatusColor, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default function PatientDashboard() {
  const { currentUser } = useAuthStore();
  const appointments = useAppointmentStore(s => s.getByPatient(currentUser?.id || ''));
  const labReports = useLabReportStore(s => s.getByPatient(currentUser?.id || ''));
  const notifications = useNotificationStore(s => s.getUnread(currentUser?.id || ''));

  if (!currentUser) return null;

  const upcomingAppts = appointments.filter(a => a.status === 'CONFIRMED' || a.status === 'PENDING').length;
  const newReports = labReports.filter(r => r.status === 'COMPLETED').length;
  
  const recentAppts = appointments.slice(0, 5);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-heading font-bold tracking-tight">Welcome, {currentUser.name}</h2>
          <p className="text-muted-foreground">Here is an overview of your health profile.</p>
        </div>
        <Button asChild className="bg-primary text-primary-foreground">
          <Link href="/patient/appointments"><Plus className="mr-2 h-4 w-4" /> Book Appointment</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Upcoming Appointments"
          value={upcomingAppts}
          icon={<Calendar size={24} className="text-blue-600" />}
          color="bg-blue-100 dark:bg-blue-900/30"
        />
        <StatCard 
          title="Lab Reports Ready"
          value={newReports}
          icon={<FlaskConical size={24} className="text-purple-600" />}
          color="bg-purple-100 dark:bg-purple-900/30"
        />
        <StatCard 
          title="Unread Notifications"
          value={notifications.length}
          icon={<Bell size={24} className="text-orange-600" />}
          color="bg-orange-100 dark:bg-orange-900/30"
        />
        <StatCard 
          title="Health Status"
          value="Stable"
          icon={<Activity size={24} className="text-emerald-600" />}
          color="bg-emerald-100 dark:bg-emerald-900/30"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Appointments</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/patient/appointments">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAppts.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No recent appointments.</p>
              ) : (
                recentAppts.map(apt => (
                  <div key={apt.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/40 border border-border/50">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {apt.doctorName.charAt(4)}
                      </div>
                      <div>
                        <p className="font-medium">{apt.doctorName}</p>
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

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Button variant="outline" className="justify-start h-12" asChild>
              <Link href="/patient/appointments"><Calendar className="mr-3 h-5 w-5 text-blue-500" /> Schedule Checkup</Link>
            </Button>
            <Button variant="outline" className="justify-start h-12" asChild>
              <Link href="/patient/lab-reports"><FlaskConical className="mr-3 h-5 w-5 text-purple-500" /> Download Reports</Link>
            </Button>
            <Button variant="outline" className="justify-start h-12" asChild>
              <Link href="/patient/blood-bank"><Droplet className="mr-3 h-5 w-5 text-red-500" /> Request Blood</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
