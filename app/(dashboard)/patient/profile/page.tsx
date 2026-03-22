'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from 'sonner';

export default function PatientProfile() {
  const { currentUser, updateProfile } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    dateOfBirth: currentUser?.dateOfBirth || '',
    gender: (currentUser?.gender as 'Male' | 'Female' | 'Other') || '',
    bloodGroup: currentUser?.bloodGroup || '',
    address: currentUser?.address || '',
    allergies: currentUser?.allergies || '',
    emergencyContact: currentUser?.emergencyContact || '',
  });
  
  if (!currentUser) return null;

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateProfile({
       ...formData,
       gender: formData.gender as 'Male' | 'Female' | 'Other',
       bloodGroup: formData.bloodGroup as any
    });
    setIsEditing(false);
    toast.success('Profile updated successfully');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-heading font-bold tracking-tight">My Profile</h2>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
        ) : (
          <div className="space-x-2">
            <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 h-fit">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
            <Avatar className="h-32 w-32 border-4 border-muted">
              <AvatarImage src={currentUser.profileImage} />
              <AvatarFallback className="text-4xl">{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-bold">{currentUser.name}</h3>
              <p className="text-sm text-muted-foreground">Patient ID: {currentUser.id}</p>
              <p className="text-sm text-muted-foreground mt-1">{currentUser.email}</p>
            </div>
            <div className="w-full pt-4 border-t border-border/50 grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Blood</p>
                <p className="font-medium text-red-500">{formData.bloodGroup || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">DOB</p>
                <p className="font-medium">{formData.dateOfBirth || 'N/A'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Manage your personal details and medical info.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input 
                  value={formData.name} 
                  onChange={(e) => handleChange('name', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input 
                  value={formData.phone} 
                  onChange={(e) => handleChange('phone', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label>Date of Birth</Label>
                <Input 
                  type="date"
                  value={formData.dateOfBirth} 
                  onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select 
                  disabled={!isEditing} 
                  value={formData.gender} 
                  onValueChange={(v) => handleChange('gender', v || '')}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Blood Group</Label>
                <Select 
                  disabled={!isEditing} 
                  value={formData.bloodGroup} 
                  onValueChange={(v) => handleChange('bloodGroup', v || '')}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Blood Group" />
                  </SelectTrigger>
                  <SelectContent>
                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                      <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Emergency Contact</Label>
                <Input 
                  value={formData.emergencyContact} 
                  onChange={(e) => handleChange('emergencyContact', e.target.value)}
                  disabled={!isEditing}
                  placeholder="Name & Number"
                />
              </div>
            </div>
            
            <div className="space-y-2 pt-2">
              <Label>Address</Label>
              <Textarea 
                value={formData.address} 
                onChange={(e) => handleChange('address', e.target.value)}
                disabled={!isEditing}
                rows={3}
              />
            </div>
            
            <div className="space-y-2 pt-2">
              <Label>Known Allergies</Label>
              <Textarea 
                value={formData.allergies} 
                onChange={(e) => handleChange('allergies', e.target.value)}
                disabled={!isEditing}
                rows={2}
                placeholder="List any known allergies..."
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
