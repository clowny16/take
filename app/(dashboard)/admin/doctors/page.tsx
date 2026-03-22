'use client';
import { useAuthStore } from '@/store/authStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import DataTable from '@/components/shared/DataTable';
import { Stethoscope } from 'lucide-react';
import { MOCK_USERS } from '@/lib/mockData';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export default function AdminDoctors() {
  const { currentUser } = useAuthStore();
  
  if (!currentUser || currentUser.role !== 'ADMIN') return null;

  const doctors = MOCK_USERS.filter(u => u.role === 'DOCTOR');

  const columns = [
    { 
      key: 'name', 
      header: 'Doctor', 
      render: (d: any) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={d.profileImage} />
            <AvatarFallback>{d.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="font-medium">{d.name}</div>
        </div>
      ),
      sortable: true 
    },
    { key: 'department', header: 'Department', sortable: true },
    { key: 'specialization', header: 'Specialization' },
    { key: 'phone', header: 'Contact' },
    { key: 'experience', header: 'Experience', render: (d: any) => `${d.experience} Yrs` },
    { 
      key: 'status', 
      header: 'Status', 
      render: (d: any) => <Badge variant={d.isAvailable ? 'default' : 'secondary'}>{d.isAvailable ? 'Available' : 'Unavailable'}</Badge> 
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center gap-3">
        <Stethoscope className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-heading font-bold tracking-tight">Doctors Directory</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Registered Doctors</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={doctors} 
            columns={columns} 
            searchKey="name" 
            searchPlaceholder="Search doctors by name..."
            pageSize={10}
          />
        </CardContent>
      </Card>
    </div>
  );
}
