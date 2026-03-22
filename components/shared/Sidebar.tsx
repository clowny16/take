'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { HeartPulse, LayoutDashboard, Calendar, FileText, Users, Droplet, Heart, User as UserIcon, LogOut, ChevronLeft, ChevronRight, ActivitySquare, BedDouble, Stethoscope, BarChart3 } from 'lucide-react';

const PATIENT_NAV = [
  { name: 'Dashboard', href: '/patient/dashboard', icon: LayoutDashboard },
  { name: 'Appointments', href: '/patient/appointments', icon: Calendar },
  { name: 'Lab Reports', href: '/patient/lab-reports', icon: FileText },
  { name: 'Blood Bank', href: '/patient/blood-bank', icon: Droplet },
  { name: 'Organ Donation', href: '/patient/organ-donation', icon: Heart },
  { name: 'Profile', href: '/patient/profile', icon: UserIcon },
];

const DOCTOR_NAV = [
  { name: 'Dashboard', href: '/doctor/dashboard', icon: LayoutDashboard },
  { name: 'Appointments', href: '/doctor/appointments', icon: Calendar },
  { name: 'Patients', href: '/doctor/patients', icon: Users },
  { name: 'Schedule', href: '/doctor/schedule', icon: ActivitySquare },
  { name: 'Lab Reports', href: '/doctor/lab-reports', icon: FileText },
];

const ADMIN_NAV = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Beds', href: '/admin/beds', icon: BedDouble },
  { name: 'Blood Bank', href: '/admin/blood-bank', icon: Droplet },
  { name: 'Doctors', href: '/admin/doctors', icon: Stethoscope },
  { name: 'Patients', href: '/admin/patients', icon: Users },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
];

export function SidebarContent({ collapsed, onMobileClose }: { collapsed?: boolean; onMobileClose?: () => void }) {
  const pathname = usePathname();
  const { currentUser, logout } = useAuthStore();

  const navItems = currentUser?.role === 'PATIENT' ? PATIENT_NAV 
                 : currentUser?.role === 'DOCTOR' ? DOCTOR_NAV 
                 : currentUser?.role === 'ADMIN' ? ADMIN_NAV : [];

  return (
    <div className="flex flex-col h-full bg-card border-r border-border">
      <div className={cn("p-4 flex items-center justify-center border-b border-border h-16", collapsed ? "px-2" : "px-6")}>
        <div className="flex items-center gap-2 text-primary">
          <HeartPulse size={28} className="animate-heartbeat flex-shrink-0" />
          {!collapsed && <span className="font-heading text-xl font-bold tracking-tight">HOSAPP</span>}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link key={item.name} href={item.href} onClick={onMobileClose}>
              <div className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors group",
                isActive ? "sidebar-item-active" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                collapsed ? "justify-center px-0" : ""
              )}>
                <item.icon size={20} className={cn("flex-shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                {!collapsed && <span className="text-sm font-medium">{item.name}</span>}
              </div>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-border">
        {currentUser && (
          <div className={cn("flex items-center gap-3", collapsed ? "justify-center" : "")}>
            <Avatar className="h-9 w-9 border border-border">
              <AvatarImage src={currentUser.profileImage} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{currentUser.name}</p>
                <Badge variant="outline" className="text-[10px] uppercase h-4 px-1">{currentUser.role}</Badge>
              </div>
            )}
            {!collapsed && (
              <Button variant="ghost" size="icon" onClick={() => logout()} title="Logout" className="flex-shrink-0 text-muted-foreground hover:text-destructive">
                <LogOut size={18} />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={cn(
      "hidden md:block h-screen flex-shrink-0 relative transition-all duration-300 ease-in-out z-20",
      collapsed ? "w-[80px]" : "w-[var(--sidebar-width)]"
    )}>
      <SidebarContent collapsed={collapsed} />
      <Button 
        variant="secondary" 
        size="icon" 
        className="absolute -right-4 top-20 h-8 w-8 rounded-full border border-border shadow-sm z-30"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </Button>
    </aside>
  );
}
