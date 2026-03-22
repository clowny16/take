'use client';
import { useAuthStore } from '@/store/authStore';
import { useAppointmentStore } from '@/store/appointmentStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import DataTable from '@/components/shared/DataTable';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';
import { formatDate, getStatusColor } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function DoctorAppointments() {
  const { currentUser } = useAuthStore();
  const { getByDoctor, updateStatus } = useAppointmentStore();

  if (!currentUser) return null;

  const appointments = getByDoctor(currentUser.id);

  const handleStatusUpdate = (id: string, status: any) => {
    updateStatus(id, status);
    toast.success(`Appointment marked as ${status}`);
  };

  const columns = [
    { key: 'date', header: 'Date', render: (a: any) => formatDate(a.date), sortable: true },
    { key: 'timeSlot', header: 'Time' },
    { key: 'patientName', header: 'Patient Name', sortable: true },
    { key: 'type', header: 'Type' },
    { key: 'reason', header: 'Reason', render: (a: any) => <span className="truncate max-w-[200px] block" title={a.reason}>{a.reason}</span> },
    { 
      key: 'status', 
      header: 'Status', 
      render: (a: any) => <Badge className={getStatusColor(a.status)} variant="outline">{a.status}</Badge>,
      sortable: true
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (a: any) => (
        <div className="flex gap-2">
          {a.status === 'PENDING' && (
            <>
              <Button variant="outline" size="sm" className="text-success hover:text-success" onClick={() => handleStatusUpdate(a.id, 'CONFIRMED')}>
                <CheckCircle className="w-4 h-4 mr-1" /> Confirm
              </Button>
              <Button variant="outline" size="sm" className="text-destructive hover:text-destructive" onClick={() => handleStatusUpdate(a.id, 'CANCELLED')}>
                <XCircle className="w-4 h-4 mr-1" /> Cancel
              </Button>
            </>
          )}
          {a.status === 'CONFIRMED' && (
            <Button variant="default" size="sm" onClick={() => handleStatusUpdate(a.id, 'COMPLETED')}>
              Mark Completed
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center gap-3">
        <Calendar className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-heading font-bold tracking-tight">Appointments</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manage Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={appointments} 
            columns={columns} 
            searchKey="patientName" 
            searchPlaceholder="Search by patient name..." 
          />
        </CardContent>
      </Card>
    </div>
  );
}
