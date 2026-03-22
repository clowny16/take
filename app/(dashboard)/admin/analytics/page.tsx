'use client';
import { useAuthStore } from '@/store/authStore';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { BarChart3 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const APPOINTMENT_DATA = [
  { name: 'Mon', appointments: 40, revenue: 24000 },
  { name: 'Tue', appointments: 30, revenue: 18000 },
  { name: 'Wed', appointments: 45, revenue: 27000 },
  { name: 'Thu', appointments: 25, revenue: 15000 },
  { name: 'Fri', appointments: 55, revenue: 33000 },
  { name: 'Sat', appointments: 60, revenue: 36000 },
  { name: 'Sun', appointments: 20, revenue: 12000 },
];

const BED_DATA = [
  { name: 'ICU', value: 8, color: '#E63946' },
  { name: 'General', value: 45, color: '#0A6EBD' },
  { name: 'Emergency', value: 12, color: '#F4A261' },
  { name: 'Private', value: 15, color: '#2DC653' },
];

export default function AdminAnalytics() {
  const { currentUser } = useAuthStore();
  
  if (!currentUser || currentUser.role !== 'ADMIN') return null;

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center gap-3">
        <BarChart3 className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-heading font-bold tracking-tight">Analytics Overview</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Appointments & Revenue trend (Weekly)</CardTitle>
            <CardDescription>Number of appointments vs Revenue in INR</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={APPOINTMENT_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis yAxisId="left" orientation="left" stroke="#0A6EBD" className="text-xs" />
                <YAxis yAxisId="right" orientation="right" stroke="#10B981" className="text-xs" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="appointments" fill="#0A6EBD" radius={[4, 4, 0, 0]} name="Appointments" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bed Occupancy by Ward</CardTitle>
            <CardDescription>Current filled beds distribution</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={BED_DATA}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={120}
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                  dataKey="value"
                >
                  {BED_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Forecast (30 Days)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart data={APPOINTMENT_DATA.map(d => ({ ...d, forecast: d.revenue * 1.15 }))} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                />
                <Legend />
                <Line type="monotone" dataKey="forecast" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Projected Revenue" />
                <Line type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2} strokeDasharray="5 5" name="Past Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
