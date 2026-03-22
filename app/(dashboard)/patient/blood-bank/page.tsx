'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useBloodBankStore } from '@/store/bloodBankStore';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Droplet, Info, Heart } from 'lucide-react';
import { BloodGroup } from '@/types';
import { generateId, getBloodGroupColor } from '@/lib/utils';
import { toast } from 'sonner';
import DataTable from '@/components/shared/DataTable';

export default function PatientBloodBank() {
  const { currentUser } = useAuthStore();
  const { inventory, requests, addRequest } = useBloodBankStore();
  const [isRequestOpen, setIsRequestOpen] = useState(false);

  // Request Form
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | ''>('');
  const [units, setUnits] = useState('1');
  const [urgency, setUrgency] = useState<'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'>('MEDIUM');
  const [hospital, setHospital] = useState('HOSAPP');
  const [contact, setContact] = useState(currentUser?.phone || '');

  if (!currentUser) return null;

  const handleRequest = () => {
    if (!bloodGroup || !units || !contact) {
      toast.error('Please fill required fields');
      return;
    }
    addRequest({
      id: generateId(),
      patientName: currentUser.name,
      bloodGroup: bloodGroup as BloodGroup,
      units: parseInt(units),
      urgency,
      hospital,
      contactPhone: contact,
      status: 'PENDING',
      requestedAt: new Date().toISOString()
    });
    toast.success('Blood request submitted successfully.');
    setIsRequestOpen(false);
    setBloodGroup(''); setUnits('1'); setUrgency('MEDIUM');
  };

  // Only show user's own requests if any. The mock data has requests by various people. We will filter by phone or just show the ones matching name.
  const myRequests = requests.filter(r => r.patientName === currentUser.name);

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <Droplet className="w-8 h-8 text-red-600" />
          <div>
            <h2 className="text-3xl font-heading font-bold tracking-tight">Blood Bank</h2>
            <p className="text-muted-foreground">Live blood inventory and requests.</p>
          </div>
        </div>
        
        <Dialog open={isRequestOpen} onOpenChange={setIsRequestOpen}>
          <DialogTrigger asChild>
            <Button variant="destructive"><Droplet className="w-4 h-4 mr-2" /> Request Blood</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Request Blood Units</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Blood Group Required</Label>
                  <Select value={bloodGroup} onValueChange={(v: any) => setBloodGroup(v)}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => <SelectItem key={bg} value={bg}>{bg}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Units Needed</Label>
                  <Input type="number" min="1" max="10" value={units} onChange={e => setUnits(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Urgency</Label>
                <Select value={urgency} onValueChange={(v: any) => setUrgency(v)}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="LOW">Low</SelectItem>
                    <SelectItem value="MEDIUM">Medium</SelectItem>
                    <SelectItem value="HIGH">High</SelectItem>
                    <SelectItem value="CRITICAL">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Hospital Name (if not here)</Label>
                <Input value={hospital} onChange={e => setHospital(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Contact Phone</Label>
                <Input value={contact} onChange={e => setContact(e.target.value)} />
              </div>
              <Button onClick={handleRequest} variant="destructive" className="w-full mt-2">Submit Request</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-red-100 dark:border-red-900/30 overflow-hidden">
        <CardHeader className="bg-red-50 dark:bg-red-950/20 pb-4 border-b border-red-100 dark:border-red-900/30">
          <CardTitle className="text-red-800 dark:text-red-400 flex items-center gap-2">
            Live Inventory
          </CardTitle>
          <CardDescription>Current available blood units at HOSAPP</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {inventory.map(item => (
              <div key={item.bloodGroup} className="flex flex-col items-center justify-center p-4 rounded-xl border border-border/50 bg-card hover:shadow-md transition-shadow">
                <div className={`text-2xl font-bold font-heading mb-2 ${getBloodGroupColor(item.unitsAvailable)}`}>
                  {item.bloodGroup}
                </div>
                <div className="text-3xl font-bold tracking-tight">
                  {item.unitsAvailable}
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                  Units
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {myRequests.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>My Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable 
              data={myRequests}
              columns={[
                { key: 'requestedAt', header: 'Date', render: (r: any) => new Date(r.requestedAt).toLocaleDateString() },
                { key: 'bloodGroup', header: 'Group', render: (r: any) => <span className="font-bold text-red-600">{r.bloodGroup}</span> },
                { key: 'units', header: 'Units' },
                { key: 'urgency', header: 'Urgency' },
                { key: 'status', header: 'Status' }
              ]}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
