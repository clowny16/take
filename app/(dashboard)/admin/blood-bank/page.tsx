'use client';
import { useAuthStore } from '@/store/authStore';
import { useBloodBankStore } from '@/store/bloodBankStore';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import DataTable from '@/components/shared/DataTable';
import { Droplet, CheckCircle, XCircle, Plus, Minus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getBloodGroupColor } from '@/lib/utils';
import { toast } from 'sonner';
import { useState } from 'react';
import { BloodGroup } from '@/types';

export default function AdminBloodBank() {
  const { currentUser } = useAuthStore();
  const { inventory, requests, updateUnits, fulfillRequest, rejectRequest } = useBloodBankStore();
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [updateGroup, setUpdateGroup] = useState<BloodGroup | ''>('');
  const [updateAmount, setUpdateAmount] = useState('0');

  if (!currentUser || currentUser.role !== 'ADMIN') return null;

  const handleUpdateInventory = () => {
    if (!updateGroup) return;
    const amt = parseInt(updateAmount);
    if (isNaN(amt) || amt < 0) return toast.error('Invalid amount');
    updateUnits(updateGroup, amt);
    toast.success(`${updateGroup} inventory updated to ${amt} units`);
    setIsUpdateOpen(false);
  };

  const columns = [
    { key: 'requestedAt', header: 'Date', render: (r: any) => new Date(r.requestedAt).toLocaleDateString(), sortable: true },
    { key: 'patientName', header: 'Patient Name', sortable: true },
    { key: 'hospital', header: 'Hospital/Location' },
    { key: 'bloodGroup', header: 'Blood Group', render: (r: any) => <span className="font-bold text-red-600">{r.bloodGroup}</span> },
    { key: 'units', header: 'Units' },
    { key: 'urgency', header: 'Urgency', render: (r: any) => (
      <Badge variant={r.urgency === 'CRITICAL' ? 'destructive' : r.urgency === 'HIGH' ? 'default' : 'secondary'}>{r.urgency}</Badge>
    )},
    { 
      key: 'status', 
      header: 'Status', 
      render: (r: any) => <Badge variant="outline">{r.status}</Badge>
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (r: any) => (
        <div className="flex gap-2">
          {r.status === 'PENDING' && (
            <>
              <Button variant="outline" size="sm" className="text-success hover:text-success" onClick={() => { fulfillRequest(r.id); toast.success('Request fulfilled'); }}>
                <CheckCircle className="w-4 h-4 mr-1" /> Fulfill
              </Button>
              <Button variant="outline" size="sm" className="text-destructive hover:text-destructive" onClick={() => { rejectRequest(r.id); toast.info('Request rejected'); }}>
                <XCircle className="w-4 h-4 mr-1" /> Reject
              </Button>
            </>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Droplet className="w-8 h-8 text-red-600" />
          <h2 className="text-3xl font-heading font-bold tracking-tight">Blood Bank Management</h2>
        </div>

        <Dialog open={isUpdateOpen} onOpenChange={setIsUpdateOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" /> Update Inventory</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Update Blood Inventory</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                {inventory.map(item => (
                  <Card 
                    key={item.bloodGroup} 
                    className={`cursor-pointer transition-colors ${updateGroup === item.bloodGroup ? 'border-primary bg-primary/5' : ''}`}
                    onClick={() => { setUpdateGroup(item.bloodGroup); setUpdateAmount(item.unitsAvailable.toString()); }}
                  >
                    <CardContent className="p-3 flex justify-between items-center">
                     <span className={`font-bold ${getBloodGroupColor(item.unitsAvailable)}`}>{item.bloodGroup}</span>
                     <span>{item.unitsAvailable} Units</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {updateGroup && (
                <div className="space-y-2 mt-4">
                  <Label>New Total Units for {updateGroup}</Label>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => setUpdateAmount(prev => Math.max(0, parseInt(prev) - 1).toString())}><Minus className="w-4 h-4" /></Button>
                    <Input type="number" value={updateAmount} onChange={e => setUpdateAmount(e.target.value)} className="text-center" />
                    <Button variant="outline" size="icon" onClick={() => setUpdateAmount(prev => (parseInt(prev) + 1).toString())}><Plus className="w-4 h-4" /></Button>
                  </div>
                  <Button onClick={handleUpdateInventory} className="w-full mt-4">Save Inventory</Button>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-red-100 dark:border-red-900/30 overflow-hidden">
        <CardHeader className="bg-red-50 dark:bg-red-950/20 pb-4 border-b border-red-100 dark:border-red-900/30">
          <CardTitle className="text-red-800 dark:text-red-400">Current Inventory Levels</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {inventory.map(item => (
              <div key={item.bloodGroup} className="flex flex-col items-center justify-center p-4 rounded-xl border border-border/50 bg-card">
                <div className={`text-2xl font-bold font-heading mb-2 ${getBloodGroupColor(item.unitsAvailable)}`}>
                  {item.bloodGroup}
                </div>
                <div className="text-3xl font-bold tracking-tight">
                  {item.unitsAvailable}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Blood Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={requests} 
            columns={columns} 
            searchKey="patientName" 
            searchPlaceholder="Search requests by patient..."
          />
        </CardContent>
      </Card>
    </div>
  );
}
