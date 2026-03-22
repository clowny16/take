'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useAppointmentStore } from '@/store/appointmentStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import DataTable from '@/components/shared/DataTable';
import { DEPARTMENTS, MOCK_USERS, generateTimeSlots } from '@/lib/mockData';
import { generateId, formatDate, getStatusColor } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function PatientAppointments() {
  const { currentUser } = useAuthStore();
  const { getByPatient, addAppointment, cancelAppointment } = useAppointmentStore();
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Booking Form State
  const [department, setDepartment] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [reason, setReason] = useState('');
  const [type, setType] = useState<'IN_PERSON' | 'TELEMEDICINE'>('IN_PERSON');

  if (!currentUser) return null;

  const appointments = getByPatient(currentUser.id);
  const timeSlots = generateTimeSlots();

  const availableDoctors = MOCK_USERS.filter(u => u.role === 'DOCTOR' && (!department || u.department === department));

  const handleBook = () => {
    if (!department || !doctorId || !date || !timeSlot || !reason) {
      toast.error('Please fill all required fields');
      return;
    }

    const doctor = availableDoctors.find(d => d.id === doctorId);
    if (!doctor) return;

    addAppointment({
      id: generateId(),
      patientId: currentUser.id,
      patientName: currentUser.name,
      patientEmail: currentUser.email,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialization: doctor.specialization!,
      doctorDepartment: doctor.department!,
      date,
      timeSlot,
      status: 'PENDING',
      reason,
      notes: '',
      type,
      consultationFee: doctor.consultationFee || 500,
      createdAt: new Date().toISOString()
    });

    toast.success('Appointment requested successfully');
    setIsBookingOpen(false);
    
    // Reset form
    setDepartment(''); setDoctorId(''); setDate(''); setTimeSlot(''); setReason(''); setType('IN_PERSON');
  };

  const columns = [
    { key: 'date', header: 'Date', render: (a: any) => formatDate(a.date), sortable: true },
    { key: 'timeSlot', header: 'Time' },
    { key: 'doctorName', header: 'Doctor', sortable: true },
    { key: 'doctorDepartment', header: 'Department', sortable: true },
    { key: 'type', header: 'Type' },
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
          {(a.status === 'PENDING' || a.status === 'CONFIRMED') && (
            <Button variant="destructive" size="sm" onClick={() => {
              cancelAppointment(a.id);
              toast.info('Appointment cancelled');
            }}>Cancel</Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-heading font-bold tracking-tight">Appointments</h2>
        
        <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
          <DialogTrigger asChild>
            <Button>Book New Appointment</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Book Appointment</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={department} onValueChange={(val) => { setDepartment(val || ''); setDoctorId(''); }}>
                  <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map(d => <SelectItem key={d.name} value={d.name}>{d.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Doctor</Label>
                <Select value={doctorId} onValueChange={(val) => setDoctorId(val || '')} disabled={!department}>
                  <SelectTrigger><SelectValue placeholder="Select Doctor" /></SelectTrigger>
                  <SelectContent>
                    {availableDoctors.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="space-y-2">
                  <Label>Time Slot</Label>
                  <Select value={timeSlot} onValueChange={(val) => setTimeSlot(val || '')}>
                    <SelectTrigger><SelectValue placeholder="Select Time" /></SelectTrigger>
                    <SelectContent>
                      {timeSlots.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Consultation Type</Label>
                <Select value={type} onValueChange={(v: any) => setType(v)}>
                  <SelectTrigger><SelectValue placeholder="Select Type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IN_PERSON">In Person</SelectItem>
                    <SelectItem value="TELEMEDICINE">Telemedicine</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Reason for Visit</Label>
                <Textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Briefly describe your symptoms..." />
              </div>
              <Button onClick={handleBook} className="w-full mt-2">Submit Request</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={appointments} 
            columns={columns} 
            searchKey="doctorName" 
            searchPlaceholder="Search by doctor name..." 
          />
        </CardContent>
      </Card>
    </div>
  );
}
