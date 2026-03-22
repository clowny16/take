'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useAppointmentStore } from '@/store/appointmentStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import DataTable from '@/components/shared/DataTable';
import { Users, FileText } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MOCK_USERS } from '@/lib/mockData';

export default function DoctorPatients() {
  const { currentUser } = useAuthStore();
  const { getByDoctor } = useAppointmentStore();
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  if (!currentUser) return null;

  const appointments = getByDoctor(currentUser.id);
  const patientIds = Array.from(new Set(appointments.map(a => a.patientId)));
  
  // In a real app we'd fetch patient details from a patientStore or userStore.
  // Here we map from MOCK_USERS for demo purposes.
  const patientsList = patientIds.map(id => MOCK_USERS.find(u => u.id === id)).filter(Boolean);

  const columns = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'phone', header: 'Contact' },
    { key: 'bloodGroup', header: 'Blood Group' },
    { key: 'gender', header: 'Gender' },
    {
      key: 'actions',
      header: 'Actions',
      render: (p: any) => (
        <Button variant="outline" size="sm" onClick={() => setSelectedPatient(p)}>
          <FileText className="w-4 h-4 mr-2" />
          View Details
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center gap-3">
        <Users className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-heading font-bold tracking-tight">My Patients</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Patient Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={patientsList}
            columns={columns}
            searchKey="name"
            searchPlaceholder="Search patients by name..."
          />
        </CardContent>
      </Card>

      <Dialog open={!!selectedPatient} onOpenChange={(val) => !val && setSelectedPatient(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Patient Profile</DialogTitle>
          </DialogHeader>
          {selectedPatient && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-muted-foreground">Name:</div><div className="font-medium">{selectedPatient.name}</div>
                <div className="text-muted-foreground">Email:</div><div className="font-medium">{selectedPatient.email}</div>
                <div className="text-muted-foreground">Phone:</div><div className="font-medium">{selectedPatient.phone}</div>
                <div className="text-muted-foreground">DOB:</div><div className="font-medium">{selectedPatient.dateOfBirth}</div>
                <div className="text-muted-foreground">Gender:</div><div className="font-medium">{selectedPatient.gender}</div>
                <div className="text-muted-foreground">Blood Group:</div><div className="font-medium text-red-500">{selectedPatient.bloodGroup}</div>
                <div className="text-muted-foreground">Allergies:</div><div className="font-medium">{selectedPatient.allergies}</div>
                <div className="text-muted-foreground">Emergency:</div><div className="font-medium">{selectedPatient.emergencyContact}</div>
              </div>
              <div className="pt-4 border-t border-border">
                <div className="text-muted-foreground text-sm mb-1">Medical History:</div>
                <div className="text-sm p-3 bg-muted rounded-md">
                  {selectedPatient.medicalHistory || 'No medical history available.'}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
