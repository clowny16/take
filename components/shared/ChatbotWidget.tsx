'use client';
import { useState, useRef, useEffect } from 'react';
import { useChatStore } from '@/store/chatStore';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Bot, X, Send, User } from 'lucide-react';
import { timeAgo, generateId } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function ChatbotWidget() {
  const { messages, isOpen, isTyping, toggleChat, addMessage, setTyping } = useChatStore();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    addMessage({
      id: generateId(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    });
    
    const text = input.trim().toLowerCase();
    setInput('');
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      let reply = 'I can help with: Appointments 📅, Lab Reports 🧪, Blood Bank 🩸, Bed Availability 🛏️, Emergency Info 🚨, and Organ Donation 💚. What do you need?';
      
      if (text.match(/hello|hi|hey/)) reply = 'Hi there! 👋 How can I help you today?';
      else if (text.match(/appointment|book/)) reply = 'To book an appointment, please visit the Appointments section from the sidebar.';
      else if (text.match(/lab|report|test/)) reply = 'Your lab reports are available in the Lab Reports section. You can download or view them there.';
      else if (text.match(/blood/)) reply = 'We currently have units available across all major blood groups. Check the Blood Bank section for details.';
      else if (text.match(/bed|admission/)) reply = 'For live bed availability and admission requests, please contact the admin desk or check the dashboard.';
      else if (text.match(/emergency/)) reply = 'Emergency Contacts🚨: Ambulance: 108 | Hospital: 022-XXXX-XXXX.';
      else if (text.match(/organ|donation/)) reply = 'Register as an organ donor in the Organ Donation section and save up to 8 lives! 💚';
      else if (text.match(/doctor|specialist/)) reply = 'We have specialists in Cardiology, Neurology, Pediatrics, Orthopedics, and Dermatology. Check the Doctors section.';
      else if (text.match(/logout|sign out/)) reply = 'You can log out by clicking your profile avatar in the top right corner.';

      addMessage({
        id: generateId(),
        role: 'bot',
        content: reply,
        timestamp: new Date().toISOString()
      });
    }, 800);
  };

  const unreadCount = !isOpen ? Math.max(0, messages.filter(m => m.role === 'bot').length - 1) : 0;

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-[60] flex flex-col items-end">
      {isOpen && (
        <Card className="w-[320px] sm:w-[380px] h-[450px] mb-4 shadow-2xl flex flex-col overflow-hidden border-border/50 animate-in slide-in-from-bottom-5">
          <CardHeader className="p-3 bg-primary text-primary-foreground flex flex-row items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot size={18} />
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-primary rounded-full"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm">HOSAPP Assistant</span>
                <span className="text-[10px] opacity-80">Online</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={toggleChat} className="text-primary-foreground hover:bg-white/20 h-8 w-8">
              <X size={18} />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 p-0 overflow-hidden bg-muted/30">
            <div ref={scrollRef} className="h-full overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                    {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                  </div>
                  <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-2.5 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-sm' : 'bg-card border border-border shadow-sm rounded-tl-sm'}`}>
                      {msg.content}
                    </div>
                    <span className="text-[10px] text-muted-foreground mt-1 px-1">
                      {timeAgo(msg.timestamp).replace('about ', '')}
                    </span>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-2 max-w-[80%] mr-auto">
                  <div className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={12} />
                  </div>
                  <div className="p-3 bg-card border border-border shadow-sm rounded-2xl rounded-tl-sm flex gap-1 items-center">
                    <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce"></div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
          
          <CardFooter className="p-3 bg-card border-t border-border">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex w-full items-center gap-2">
              <Input 
                placeholder="Type your message..." 
                value={input} 
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-full bg-muted/50"
              />
              <Button type="submit" size="icon" disabled={!input.trim() || isTyping} className="rounded-full flex-shrink-0 w-9 h-9">
                <Send size={16} className={input.trim() ? "translate-x-0.5" : ""} />
              </Button>
            </form>
          </CardFooter>
        </Card>
      )}

      <Button 
        onClick={toggleChat}
        className="w-14 h-14 rounded-full shadow-xl flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground relative transition-transform hover:scale-105"
      >
        {isOpen ? <X size={24} /> : <Bot size={28} />}
        {!isOpen && unreadCount > 0 && (
          <Badge className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive p-0 text-[10px] text-white border-2 border-background">
            {unreadCount}
          </Badge>
        )}
      </Button>
    </div>
  );
}
