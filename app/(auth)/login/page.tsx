'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { HeartPulse, Activity, Users, Server, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';

const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(1, { message: 'Password is required' }),
  rememberMe: z.boolean().default(false).optional(),
});

export default function LoginPage() {
  const router = useRouter();
  const { login, error, clearError } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    clearError();
    const success = login(data.email, data.password);
    if (success) {
      router.push('/dashboard');
    }
  };

  const fillDemo = (role: 'patient' | 'doctor' | 'admin') => {
    const creds = {
      patient: { email: 'patient@hosapp.com', password: 'Patient@123' },
      doctor: { email: 'doctor@hosapp.com', password: 'Doctor@123' },
      admin: { email: 'admin@hosapp.com', password: 'Admin@123' }
    };
    form.setValue('email', creds[role].email);
    form.setValue('password', creds[role].password);
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col flex-1 bg-gradient-to-br from-[#0A6EBD] to-[#004A8A] text-white p-12 relative overflow-hidden">
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse size={36} className="animate-heartbeat" />
            <span className="font-heading text-2xl font-bold">HOSAPP</span>
          </div>
          
          <div className="space-y-6 max-w-lg">
            <h1 className="font-heading text-5xl md:text-6xl font-bold leading-tight">
              Your health, managed smarter
            </h1>
            <p className="text-lg text-blue-100 opacity-90">
              The complete, modern, and intelligent system for hospitals, clinics, and healthcare professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            <div className="flex flex-col gap-2 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
              <Activity className="h-6 w-6 text-blue-200" />
              <span className="text-3xl font-bold">1,200+</span>
              <span className="text-sm font-medium text-blue-200">Doctors</span>
            </div>
            <div className="flex flex-col gap-2 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
              <Users className="h-6 w-6 text-blue-200" />
              <span className="text-3xl font-bold">50,000+</span>
              <span className="text-sm font-medium text-blue-200">Patients</span>
            </div>
            <div className="flex flex-col gap-2 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
              <Server className="h-6 w-6 text-blue-200" />
              <span className="text-3xl font-bold">99.9%</span>
              <span className="text-sm font-medium text-blue-200">Uptime</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 h-full overflow-y-auto">
        <div className="w-full max-w-[400px] flex flex-col items-center lg:items-start space-y-8">
          <div className="lg:hidden flex items-center gap-2 text-primary mb-2">
            <HeartPulse size={36} className="animate-heartbeat" />
            <span className="font-heading text-3xl font-bold">HOSAPP</span>
          </div>

          <div className="flex flex-col space-y-2 text-center lg:text-left w-full">
            <h2 className="text-3xl font-heading font-bold tracking-tight">Welcome back</h2>
            <p className="text-muted-foreground">Sign in to your account to continue</p>
          </div>

          {error && (
            <Alert variant="destructive" className="w-full">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 w-full">
              <FormField
                control={form.control}
                name="email"
                render={({ field }: any) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" type="email" autoComplete="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="password"
                render={({ field }: any) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input 
                          placeholder="••••••••" 
                          type={showPassword ? 'text' : 'password'} 
                          autoComplete="current-password" 
                          {...field} 
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-9 w-9 text-muted-foreground hover:text-foreground"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-between">
                <FormField
                  control={form.control}
                  name="rememberMe"
                  render={({ field }: any) => (
                    <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="text-sm font-medium cursor-pointer">Remember me</FormLabel>
                    </FormItem>
                  )}
                />
                <Button variant="link" type="button" className="px-0 font-medium text-sm text-primary">
                  Forgot password?
                </Button>
              </div>

              <Button type="submit" className="w-full h-11 text-base font-semibold">
                Sign In
              </Button>
            </form>
          </Form>

          <p className="text-center w-full text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link href="/register" className="font-semibold text-primary hover:underline">
              Create one
            </Link>
          </p>

          <div className="w-full border-t border-border pt-6 mt-6">
            <p className="text-center text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
              Quick Login Demo
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <Button type="button" variant="outline" className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 border-blue-200 dark:bg-blue-900/30" onClick={() => fillDemo('patient')}>
                Patient
              </Button>
              <Button type="button" variant="outline" className="text-xs bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-800 border-indigo-200 dark:bg-indigo-900/30" onClick={() => fillDemo('doctor')}>
                Doctor
              </Button>
              <Button type="button" variant="outline" className="text-xs bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 border-emerald-200 dark:bg-emerald-900/30" onClick={() => fillDemo('admin')}>
                Admin
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
