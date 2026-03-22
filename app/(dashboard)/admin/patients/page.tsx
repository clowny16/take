'use client';
import { useAuthStore } from '@/store/authStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import DataTable from '@/components/shared/DataTable';
import { Users } from 'lucide-react';
import { MOCK_USERS } from '@/lib/mockData';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export default function AdminPatients() {
  const { currentUser } = useAuthStore();
  
  if (!currentUser || currentUser.role !== 'ADMIN') return null;

  const patients = MOCK_USERS.filter(u => u.role === 'PATIENT');

  const columns = [
    { 
      key: 'name', 
      header: 'Patient Info', 
      render: (p: any) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={p.profileImage} />
            <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{p.name}</div>
            <div className="text-xs text-muted-foreground">{p.email}</div>
          </div>
        </div>
      ),
      sortable: true 
    },
    { key: 'phone', header: 'Contact' },
    { key: 'bloodGroup', header: 'Blood Group' },
    { key: 'dateOfBirth', header: 'DOB' },
    { key: 'gender', header: 'Gender' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center gap-3">
        <Users className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-heading font-bold tracking-tight">Patients Directory</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Registered Patients</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={patients} 
            columns={columns} 
            searchKey="name" 
            searchPlaceholder="Search patients by name..."
            pageSize={10}
          />
        </CardContent>
      </Card>
    </div>
  );
}
