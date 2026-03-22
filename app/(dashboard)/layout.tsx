'use client';
import AuthGuard from '@/components/shared/AuthGuard';
import Sidebar from '@/components/shared/Sidebar';
import Topbar from '@/components/shared/Topbar';
import ChatbotWidget from '@/components/shared/ChatbotWidget';
import VoiceButton from '@/components/shared/VoiceButton';
import { Toaster } from 'sonner';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="flex h-screen bg-background overflow-hidden">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Topbar />
          <main className="flex-1 overflow-y-auto p-6">
            {children}
          </main>
        </div>
        <ChatbotWidget />
        <VoiceButton />
        <Toaster richColors position="top-right" />
      </div>
    </AuthGuard>
  );
}
