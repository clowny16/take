'use client';
import { useAuthStore } from '@/store/authStore';
import { useLabReportStore } from '@/store/labReportStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import DataTable from '@/components/shared/DataTable';
import { formatDate, getStatusColor } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { FileText, Download } from 'lucide-react';
import { toast } from 'sonner';

export default function PatientLabReports() {
  const { currentUser } = useAuthStore();
  const { getByPatient } = useLabReportStore();

  if (!currentUser) return null;

  const reports = getByPatient(currentUser.id);

  const columns = [
    { key: 'orderedAt', header: 'Ordered On', render: (r: any) => formatDate(r.orderedAt), sortable: true },
    { key: 'testName', header: 'Test Name', sortable: true },
    { key: 'testCategory', header: 'Category' },
    { key: 'doctorName', header: 'Referred By' },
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
          {r.status === 'COMPLETED' ? (
            <Button variant="outline" size="sm" onClick={() => toast.success(`Downloading ${r.testName} report...`)}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          ) : (
            <Button variant="ghost" size="sm" disabled>
              Processing
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center gap-3">
        <FileText className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-heading font-bold tracking-tight">Lab Reports</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={reports} 
            columns={columns} 
            searchKey="testName" 
            searchPlaceholder="Search by test name..." 
          />
        </CardContent>
      </Card>
    </div>
  );
}
