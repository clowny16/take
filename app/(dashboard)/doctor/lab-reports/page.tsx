'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useLabReportStore } from '@/store/labReportStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import DataTable from '@/components/shared/DataTable';
import { FileText, Plus, CheckCircle } from 'lucide-react';
import { generateId, formatDate, getStatusColor } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useAppointmentStore } from '@/store/appointmentStore';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function DoctorLabReports() {
  const { currentUser } = useAuthStore();
  const { reports, addReport, updateStatus, updateReport } = useLabReportStore();
  const { getByDoctor } = useAppointmentStore();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<any>(null);

  // Add form state
  const [patientId, setPatientId] = useState('');
  const [testName, setTestName] = useState('');
  const [category, setCategory] = useState<'BLOOD'|'URINE'|'XRAY'|'MRI'|'CT'|'OTHER'>('BLOOD');

  // Result form state
  const [result, setResult] = useState('');
  const [remarks, setRemarks] = useState('');

  if (!currentUser) return null;

  const myReports = reports.filter(r => r.doctorId === currentUser.id);
  
  // Get unique patients of this doctor
  const myPatients = Array.from(new Set(getByDoctor(currentUser.id).map(a => JSON.stringify({ id: a.patientId, name: a.patientName })))).map(s => JSON.parse(s));

  const handleOrderTest = () => {
    if (!patientId || !testName || !category) return toast.error('Fill required fields');
    const patient = myPatients.find(p => p.id === patientId);
    
    addReport({
      id: generateId(),
      patientId: patient.id,
      patientName: patient.name,
      doctorId: currentUser.id,
      doctorName: currentUser.name,
      testName,
      testCategory: category,
      status: 'IN_PROGRESS',
      result: '',
      normalRange: '',
      remarks: '',
      orderedAt: new Date().toISOString(),
      completedAt: ''
    });
    toast.success('Lab test ordered successfully');
    setIsAddOpen(false);
    setPatientId(''); setTestName('');
  };

  const handleUploadResult = () => {
    if (!result) return toast.error('Result is required');
    updateReport(selectedReport.id, { result, remarks, status: 'COMPLETED', completedAt: new Date().toISOString() });
    toast.success('Test results uploaded');
    setSelectedReport(null);
    setResult(''); setRemarks('');
  };

  const columns = [
    { key: 'orderedAt', header: 'Date', render: (r: any) => formatDate(r.orderedAt), sortable: true },
    { key: 'patientName', header: 'Patient Name', sortable: true },
    { key: 'testName', header: 'Test Name' },
    { key: 'testCategory', header: 'Category' },
    { 
      key: 'status', 
      header: 'Status', 
      render: (r: any) => <Badge className={getStatusColor(r.status)} variant="outline">{r.status}</Badge>,
      sortable: true
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (r: any) => (
        <div className="flex gap-2">
          {r.status !== 'COMPLETED' ? (
            <Button variant="outline" size="sm" onClick={() => setSelectedReport(r)}>
              Enter Results
            </Button>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => { setSelectedReport(r); setResult(r.result); setRemarks(r.remarks); }}>
              View
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <FileText className="w-8 h-8 text-primary" />
          <h2 className="text-3xl font-heading font-bold tracking-tight">Lab Reports</h2>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" /> Order New Test</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Order Lab Test</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Patient</Label>
                <Select value={patientId} onValueChange={(val) => setPatientId(val || '')}>
                  <SelectTrigger><SelectValue placeholder="Select Patient" /></SelectTrigger>
                  <SelectContent>
                    {myPatients.map((p: any) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Test Name</Label>
                <Input placeholder="e.g., Complete Blood Count" value={testName} onChange={e => setTestName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={(val: any) => setCategory(val || '')}>
                  <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BLOOD">Blood Test</SelectItem>
                    <SelectItem value="URINE">Urine Test</SelectItem>
                    <SelectItem value="XRAY">X-Ray</SelectItem>
                    <SelectItem value="MRI">MRI</SelectItem>
                    <SelectItem value="CT">CT Scan</SelectItem>
                    <SelectItem value="OTHER">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleOrderTest} className="w-full mt-2">Submit Order</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Requested Tests</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={myReports} 
            columns={columns} 
            searchKey="patientName" 
            searchPlaceholder="Search by patient name..." 
          />
        </CardContent>
      </Card>

      <Dialog open={!!selectedReport} onOpenChange={(val) => !val && setSelectedReport(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedReport?.status === 'COMPLETED' ? 'View Results' : 'Enter Test Results'}</DialogTitle>
          </DialogHeader>
          {selectedReport && (
            <div className="grid gap-4 py-4">
              <div className="bg-muted/50 p-3 rounded-lg text-sm">
                <div><strong>Patient:</strong> {selectedReport.patientName}</div>
                <div><strong>Test:</strong> {selectedReport.testName}</div>
                <div><strong>Ordered:</strong> {formatDate(selectedReport.orderedAt)}</div>
              </div>
              
              <div className="space-y-2">
                <Label>Results Findings</Label>
                <Textarea 
                  rows={4}
                  value={selectedReport.status === 'COMPLETED' ? selectedReport.result : result} 
                  onChange={e => setResult(e.target.value)}
                  disabled={selectedReport.status === 'COMPLETED'}
                  placeholder="Enter metric values..."
                />
              </div>
              <div className="space-y-2">
                <Label>Doctor Remarks</Label>
                <Textarea 
                  rows={2}
                  value={selectedReport.status === 'COMPLETED' ? selectedReport.remarks : remarks} 
                  onChange={e => setRemarks(e.target.value)}
                  disabled={selectedReport.status === 'COMPLETED'}
                  placeholder="Any specific observations..."
                />
              </div>
              
              {selectedReport.status !== 'COMPLETED' && (
                <Button onClick={handleUploadResult} className="w-full mt-2">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark Complete
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
