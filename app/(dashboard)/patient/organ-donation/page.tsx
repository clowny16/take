'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useOrganDonationStore } from '@/store/organDonationStore';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Heart, UploadCloud, Info } from 'lucide-react';
import { OrganType } from '@/types';
import { generateId } from '@/lib/utils';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';

const ORGANS: { id: OrganType; label: string }[] = [
  { id: 'KIDNEY', label: 'Kidney' },
  { id: 'HEART', label: 'Heart' },
  { id: 'LIVER', label: 'Liver' },
  { id: 'LUNGS', label: 'Lungs' },
  { id: 'PANCREAS', label: 'Pancreas' },
  { id: 'CORNEA', label: 'Cornea (Eyes)' },
  { id: 'OTHER', label: 'Tissues' },
  { id: 'BONE_MARROW', label: 'Bone Marrow' },
];

export default function PatientOrganDonation() {
  const { currentUser } = useAuthStore();
  const { getByPatient, register } = useOrganDonationStore();

  const [selectedOrgans, setSelectedOrgans] = useState<OrganType[]>([]);
  const [contact, setContact] = useState(currentUser?.emergencyContact || '');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);

  if (!currentUser) return null;

  const existingDonations = getByPatient(currentUser.id);
  const hasRegistered = existingDonations.length > 0;

  const handleToggle = (organ: OrganType) => {
    setSelectedOrgans(prev => 
      prev.includes(organ) ? prev.filter(o => o !== organ) : [...prev, organ]
    );
  };

  const onSubmit = () => {
    if (selectedOrgans.length === 0) {
      toast.error('Please select at least one organ to donate');
      return;
    }
    if (!contact) {
      toast.error('Emergency contact is required');
      return;
    }
    if (!consent) {
      toast.error('You must agree to the terms');
      return;
    }

    register({
      id: generateId(),
      patientId: currentUser.id,
      patientName: currentUser.name,
      organs: selectedOrgans,
      status: 'REGISTERED',
      registeredAt: new Date().toISOString(),
      emergencyContact: contact,
      notes
    });

    toast.success('Thank you! Your pledge has been registered.');
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <Heart className="w-8 h-8 text-emerald-600" />
          <div>
            <h2 className="text-3xl font-heading font-bold tracking-tight">Organ Donation</h2>
            <p className="text-muted-foreground">Pledge to save lives.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30">
            <CardHeader>
              <CardTitle className="text-emerald-800 dark:text-emerald-400">The Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-emerald-900/80 dark:text-emerald-200/80">
              <p>Did you know that one organ donor can save up to <strong>8 lives</strong> and enhance the lives of up to 50 others through tissue donation?</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Corneas can restore sight to 2 people.</li>
                <li>Kidneys can free 2 people from dialysis.</li>
                <li>Heart, liver, and lungs can save lives immediately.</li>
              </ul>
            </CardContent>
          </Card>

          {hasRegistered && (
            <Card>
              <CardHeader>
                <CardTitle>Your Pledge</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-none">{existingDonations[0].status}</Badge>
                <p className="text-sm text-muted-foreground">Registered on: {new Date(existingDonations[0].registeredAt).toLocaleDateString()}</p>
                <div>
                  <p className="text-xs font-semibold uppercase mb-2">Pledged Organs:</p>
                  <div className="flex flex-wrap gap-2">
                    {existingDonations[0].organs.map(o => (
                      <Badge key={o} variant="secondary">{o}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {!hasRegistered && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Pledge Registration Form</CardTitle>
              <CardDescription>Select the organs/tissues you wish to donate.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ORGANS.map(organ => (
                  <div 
                    key={organ.id} 
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all flex flex-col items-center justify-center text-center gap-2 ${selectedOrgans.includes(organ.id) ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : 'border-border hover:border-emerald-200'}`}
                    onClick={() => handleToggle(organ.id)}
                  >
                    <span className="text-sm font-medium">{organ.label}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Emergency Contact</Label>
                  <Input value={contact} onChange={e => setContact(e.target.value)} placeholder="Family member name & number" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Additional Notes / Directives</Label>
                <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any specific instructions or medical history relevant to donation." className="resize-none" rows={3} />
              </div>

              <div className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg">
                <Checkbox id="consent" checked={consent} onCheckedChange={(v) => setConsent(v as boolean)} className="mt-1" />
                <div className="space-y-1">
                  <Label htmlFor="consent" className="font-semibold">I willingly consent to donate my organs</Label>
                  <p className="text-xs text-muted-foreground">
                    I authorize the hospital to use my organs/tissues for transplantation upon my passing according to the applicable laws.
                  </p>
                </div>
              </div>

            </CardContent>
            <CardFooter>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" onClick={onSubmit}>
                Register Pledge
              </Button>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}
