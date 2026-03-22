'use client';
import { useState } from 'react';
import { useNotificationStore } from '@/store/notificationStore';
import { useAuthStore } from '@/store/authStore';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Calendar, FlaskConical, AlertTriangle, Info, Droplet } from 'lucide-react';
import { timeAgo } from '@/lib/utils';

export default function NotificationBell() {
  const { currentUser } = useAuthStore();
  const { getUnread, getForUser, markAsRead, markAllAsRead } = useNotificationStore();
  const [open, setOpen] = useState(false);

  if (!currentUser) return null;

  const unreadCount = getUnread(currentUser.id).length;
  const notifications = getForUser(currentUser.id).slice(0, 5);

  const getIcon = (type: string) => {
    switch (type) {
      case 'APPOINTMENT': return <Calendar className="w-4 h-4 text-blue-500" />;
      case 'LAB_REPORT': return <FlaskConical className="w-4 h-4 text-purple-500" />;
      case 'EMERGENCY': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'BLOOD': return <Droplet className="w-4 h-4 text-red-600" />;
      case 'SYSTEM':
      default: return <Info className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full w-9 h-9">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-destructive text-white rounded-full border-2 border-card">
              {unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h4 className="text-sm font-semibold">Notifications</h4>
          {unreadCount > 0 && (
            <Button variant="link" className="text-xs p-0 h-auto text-primary" onClick={() => markAllAsRead(currentUser.id)}>
              Mark all as read
            </Button>
          )}
        </div>
        <div className="flex flex-col max-h-[300px] overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground">No notifications</div>
          ) : (
            notifications.map((n) => (
              <div 
                key={n.id} 
                className={`flex gap-3 p-4 border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer ${!n.isRead ? 'bg-primary/5 border-l-2 border-l-primary' : ''}`}
                onClick={() => {
                  markAsRead(n.id);
                  setOpen(false);
                }}
              >
                <div className="mt-0.5">{getIcon(n.type)}</div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">{n.title}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{n.message}</p>
                  <p className="text-[10px] text-muted-foreground">{timeAgo(n.createdAt)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
