'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useBedStore } from '@/store/bedStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import DataTable from '@/components/shared/DataTable';
import { BedDouble, CheckCircle, Wrench, UserPlus, LogOut } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Bed } from '@/types';
import { MOCK_USERS } from '@/lib/mockData';

export default function AdminBeds() {
  const { currentUser } = useAuthStore();
  const { beds, admitPatient, dischargePatient, setMaintenance, updateBed } = useBedStore();
  const [admitDialog, setAdmitDialog] = useState<Bed | null>(null);
  const [patientId, setPatientId] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');

  if (!currentUser || currentUser.role !== 'ADMIN') return null;

  const patients = MOCK_USERS.filter(u => u.role === 'PATIENT');

  const handleAdmit = () => {
    if (!patientId || !diagnosis) return toast.error('Please fill required fields');
    const patient = patients.find(p => p.id === patientId);
    if (patient && admitDialog) {
      admitPatient(admitDialog.id, patient.name, patient.id, diagnosis, notes);
      toast.success(`${patient.name} admitted to ${admitDialog.bedNumber}`);
      setAdmitDialog(null);
      setPatientId(''); setDiagnosis(''); setNotes('');
    }
  };

  const getBedStatusColor = (status: string) => {
    switch(status) {
      case 'AVAILABLE': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-none';
      case 'OCCUPIED': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-none';
      case 'MAINTENANCE': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400 border-none';
      default: return '';
    }
  };

  const columns = [
    { key: 'bedNumber', header: 'Bed Number', sortable: true },
    { key: 'ward', header: 'Ward', sortable: true },
    { key: 'type', header: 'Type' },
    { 
      key: 'status', 
      header: 'Status', 
      render: (b: any) => <Badge className={getBedStatusColor(b.status)}>{b.status}</Badge>,
      sortable: true 
    },
    { key: 'patientName', header: 'Current Patient', render: (b: any) => b.patientName || '-' },
    {
      key: 'actions',
      header: 'Actions',
      render: (b: Bed) => (
        <div className="flex gap-2">
          {b.status === 'AVAILABLE' && (
            <>
              <Button variant="outline" size="sm" onClick={() => setAdmitDialog(b)}>
                <UserPlus className="w-4 h-4 mr-1" /> Admit
              </Button>
              <Button variant="outline" size="sm" className="text-orange-600 hover:text-orange-700" onClick={() => {
                setMaintenance(b.id);
                toast.info(`${b.bedNumber} marked for maintenance`);
              }}>
                <Wrench className="w-4 h-4" />
              </Button>
            </>
          )}
          {b.status === 'OCCUPIED' && (
            <Button variant="outline" size="sm" className="text-blue-600 hover:text-blue-700" onClick={() => {
              dischargePatient(b.id);
              toast.success(`Patient discharged from ${b.bedNumber}`);
            }}>
              <LogOut className="w-4 h-4 mr-1" /> Discharge
            </Button>
          )}
          {b.status === 'MAINTENANCE' && (
            <Button variant="outline" size="sm" className="text-emerald-600 hover:text-emerald-700" onClick={() => {
              updateBed(b.id, { status: 'AVAILABLE' });
              toast.success(`${b.bedNumber} is now available`);
            }}>
              <CheckCircle className="w-4 h-4 mr-1" /> Ready
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center gap-3">
        <BedDouble className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-heading font-bold tracking-tight">Bed Management</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hospital Beds</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={beds} 
            columns={columns} 
            searchKey="bedNumber" 
            searchPlaceholder="Search by bed number..."
            pageSize={15}
          />
        </CardContent>
      </Card>

      <Dialog open={!!admitDialog} onOpenChange={(val) => !val && setAdmitDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Admit Patient to {admitDialog?.bedNumber}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Select Patient</Label>
              <Select value={patientId} onValueChange={(val) => setPatientId(val || '')}>
                <SelectTrigger><SelectValue placeholder="Choose incoming patient" /></SelectTrigger>
                <SelectContent>
                  {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Diagnosis Focus</Label>
              <Input value={diagnosis} onChange={e => setDiagnosis(e.target.value)} placeholder="e.g. Observation, Post-op" />
            </div>
            <div className="space-y-2">
              <Label>Notes (Optional)</Label>
              <Input value={notes} onChange={e => setNotes(e.target.value)} placeholder="Additional instructions" />
            </div>
            <Button onClick={handleAdmit} className="w-full">Admit Now</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
