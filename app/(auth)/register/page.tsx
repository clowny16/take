'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthStore } from '@/store/authStore';
import { generateId } from '@/lib/utils';
import { DEPARTMENTS } from '@/lib/mockData';
import { toast } from 'sonner';
import { Role } from '@/types';
import Link from 'next/link';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

const registerSchema = z.object({
  role: z.enum(['PATIENT', 'DOCTOR']),
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Minimum 6 characters'),
  confirmPassword: z.string(),
  phone: z.string().min(10, 'Valid phone required'),
  
  dateOfBirth: z.string().optional(),
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  bloodGroup: z.string().optional(),
  address: z.string().optional(),
  allergies: z.string().optional(),
  
  specialization: z.string().optional(),
  department: z.string().optional(),
  licenseNumber: z.string().optional(),
  qualification: z.string().optional(),
  experience: z.string().optional(),
  consultationFee: z.string().optional()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword']
});

type FormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'PATIENT', name: '', email: '', password: '', confirmPassword: '', phone: '' },
    mode: 'onChange'
  });

  const handleNext = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await form.trigger(['name', 'email', 'password', 'confirmPassword', 'phone', 'role']);
    } else if (step === 2) {
      const role = form.getValues('role');
      if (role === 'PATIENT') {
        isValid = await form.trigger(['dateOfBirth', 'gender', 'bloodGroup', 'address']);
      } else {
        isValid = await form.trigger(['specialization', 'department', 'licenseNumber', 'qualification', 'experience', 'consultationFee']);
      }
    }
    
    if (isValid) {
      setStep(s => s + 1);
    } else {
      toast.error('Please fix the errors before continuing.');
    }
  };

  const onSubmit = (data: FormValues) => {
    toast.success('Registration successful! Since this is a demo, please use quick login.');
    router.push('/login');
  };

  return (
    <div className="flex min-h-screen bg-muted/30 items-center justify-center p-4 py-12">
      <Card className="w-full max-w-2xl border-border/60 shadow-xl">
        <CardHeader className="text-center pb-8 border-b border-border/40">
          <CardTitle className="font-heading text-3xl">Create an account</CardTitle>
          <CardDescription>Join HOSAPP to manage healthcare effortlessly.</CardDescription>
          <Progress value={step * 33.33} className="h-2 mt-6" />
          <div className="flex justify-between text-xs text-muted-foreground mt-2 px-1">
            <span className={step >= 1 ? 'text-primary font-medium' : ''}>Personal Info</span>
            <span className={step >= 2 ? 'text-primary font-medium' : ''}>Role Details</span>
            <span className={step >= 3 ? 'text-primary font-medium' : ''}>Review</span>
          </div>
        </CardHeader>
        <CardContent className="pt-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>I am registering as a</FormLabel>
                        <FormControl>
                          <Tabs value={field.value} onValueChange={field.onChange} className="w-full">
                            <TabsList className="grid w-full grid-cols-2 mb-2">
                              <TabsTrigger value="PATIENT">Patient</TabsTrigger>
                              <TabsTrigger value="DOCTOR">Doctor</TabsTrigger>
                            </TabsList>
                          </Tabs>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="john@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="password" render={({ field }) => (
                      <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="confirmPassword" render={({ field }) => (
                      <FormItem><FormLabel>Confirm Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="+1 234 567 8900" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
              )}

              {step === 2 && form.getValues('role') === 'PATIENT' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="dateOfBirth" render={({ field }) => (
                      <FormItem><FormLabel>Date of Birth</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="bloodGroup" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Blood Group</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                              <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  
                  <FormField control={form.control} name="gender" render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Gender</FormLabel>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-row space-x-4">
                          <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Male" /></FormControl><FormLabel className="font-normal">Male</FormLabel></FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Female" /></FormControl><FormLabel className="font-normal">Female</FormLabel></FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Other" /></FormControl><FormLabel className="font-normal">Other</FormLabel></FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  
                  <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem><FormLabel>Address</FormLabel><FormControl><Textarea className="resize-none" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="allergies" render={({ field }) => (
                    <FormItem><FormLabel>Allergies (if any)</FormLabel><FormControl><Input placeholder="E.g., Peanuts, Dust..." {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
              )}

              {step === 2 && form.getValues('role') === 'DOCTOR' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="specialization" render={({ field }) => (
                      <FormItem><FormLabel>Specialization</FormLabel><FormControl><Input placeholder="Cardiologist" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="department" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Department</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {DEPARTMENTS.map(d => (
                              <SelectItem key={d.name} value={d.name}>{d.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="licenseNumber" render={({ field }) => (
                      <FormItem><FormLabel>Medical License Number</FormLabel><FormControl><Input placeholder="MCI-12345" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="qualification" render={({ field }) => (
                      <FormItem><FormLabel>Qualification</FormLabel><FormControl><Input placeholder="MBBS, MD" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="experience" render={({ field }) => (
                      <FormItem><FormLabel>Years of Experience</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="consultationFee" render={({ field }) => (
                      <FormItem><FormLabel>Consultation Fee ($)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <div className="bg-muted p-4 rounded-lg space-y-4">
                    <h3 className="font-semibold border-b border-border pb-2">Review your details</h3>
                    <div className="grid grid-cols-2 gap-y-2 text-sm">
                      <div className="text-muted-foreground">Name:</div><div>{form.getValues('name')}</div>
                      <div className="text-muted-foreground">Email:</div><div>{form.getValues('email')}</div>
                      <div className="text-muted-foreground">Phone:</div><div>{form.getValues('phone')}</div>
                      <div className="text-muted-foreground">Role:</div><div><Badge>{form.getValues('role')}</Badge></div>
                      {form.getValues('role') === 'PATIENT' ? (
                        <>
                          <div className="text-muted-foreground">DOB:</div><div>{form.getValues('dateOfBirth')}</div>
                          <div className="text-muted-foreground">Blood:</div><div>{form.getValues('bloodGroup')}</div>
                        </>
                      ) : (
                        <>
                          <div className="text-muted-foreground">Department:</div><div>{form.getValues('department')}</div>
                          <div className="text-muted-foreground">License:</div><div>{form.getValues('licenseNumber')}</div>
                        </>
                      )}
                    </div>
                  </div>
                  <Alert className="bg-primary/5 border-primary/20 text-primary">
                    <CardDescription className="text-primary mt-0">By clicking confirm, you agree to our Terms of Service and Privacy Policy.</CardDescription>
                  </Alert>
                </div>
              )}

              <div className="flex justify-between pt-4 pb-2 border-t border-border">
                <Button type="button" variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 1}>
                  Back
                </Button>
                {step < 3 ? (
                  <Button type="button" onClick={handleNext}>Next Step</Button>
                ) : (
                  <Button type="submit" size="lg">Confirm & Register</Button>
                )}
              </div>
              
              {step === 1 && (
                <div className="text-center pt-2">
                  <p className="text-sm text-muted-foreground">
                    Already have an account? <Link href="/login" className="text-primary font-medium hover:underline">Log in</Link>
                  </p>
                </div>
              )}
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
