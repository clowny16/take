'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Clock } from 'lucide-react';
import { toast } from 'sonner';

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export default function DoctorSchedule() {
  const { currentUser, updateProfile } = useAuthStore();
  
  const [workingDays, setWorkingDays] = useState<string[]>(currentUser?.workingDays || []);
  const [workingHoursStart, setWorkingHoursStart] = useState(currentUser?.workingHoursStart || '09:00');
  const [workingHoursEnd, setWorkingHoursEnd] = useState(currentUser?.workingHoursEnd || '17:00');

  if (!currentUser) return null;

  const toggleDay = (day: string) => {
    setWorkingDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSave = () => {
    updateProfile({
      workingDays,
      workingHoursStart,
      workingHoursEnd
    });
    toast.success('Schedule updated successfully');
  };

  return (
    <div className="space-y-6 animate-in fade-in max-w-3xl">
      <div className="flex items-center gap-3">
        <Clock className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-heading font-bold tracking-tight">My Schedule</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Availability Settings</CardTitle>
          <CardDescription>Configure your working days and hours for patient appointments.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <Label className="text-base font-semibold">Working Days</Label>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
              {DAYS.map(day => (
                <div key={day} className="flex items-center space-x-2 border rounded-md p-3 hover:bg-muted/50 transition-colors">
                  <Checkbox 
                    id={`day-${day}`} 
                    checked={workingDays.includes(day)}
                    onCheckedChange={() => toggleDay(day)}
                  />
                  <Label htmlFor={`day-${day}`} className="cursor-pointer">{day}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <Label className="text-base font-semibold">Working Hours</Label>
            <div className="flex items-center gap-4">
              <div className="space-y-2">
                <Label>Start Time</Label>
                <Input type="time" value={workingHoursStart} onChange={e => setWorkingHoursStart(e.target.value)} />
              </div>
              <div className="pt-8">to</div>
              <div className="space-y-2">
                <Label>End Time</Label>
                <Input type="time" value={workingHoursEnd} onChange={e => setWorkingHoursEnd(e.target.value)} />
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSave} className="w-full sm:w-auto">Save Schedule</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
