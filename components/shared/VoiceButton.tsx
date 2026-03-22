'use client';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Mic, MicOff } from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/authStore';

export default function VoiceButton() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const router = useRouter();
  const { logout } = useAuthStore();

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleVoiceCommand = useCallback((command: string) => {
    const cmd = command.toLowerCase();
    if (cmd.includes('book appointment') || cmd.includes('appointment')) {
      speak('Opening appointment booking.'); router.push('/patient/appointments');
    } else if (cmd.includes('lab report') || cmd.includes('reports')) {
      speak('Opening your lab reports.'); router.push('/patient/lab-reports');
    } else if (cmd.includes('blood bank') || cmd.includes('blood')) {
      speak('Opening blood bank.'); router.push('/patient/blood-bank');
    } else if (cmd.includes('dashboard') || cmd.includes('home')) {
      speak('Going to dashboard.'); router.push('/dashboard');
    } else if (cmd.includes('organ') || cmd.includes('donation')) {
      speak('Opening organ donation.'); router.push('/patient/organ-donation');
    } else if (cmd.includes('logout') || cmd.includes('sign out')) {
      speak('Logging you out.');
      logout();
    } else {
      speak('Sorry, I did not understand. Please try again.');
      toast.error(`Voice: "${command}" — command not recognized.`);
    }
  }, [router, logout]);

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) { toast.error('Voice recognition not supported in this browser.'); return; }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (e: any) => {
      const text = e.results[0][0].transcript;
      setTranscript(text);
      toast.info(`🎤 Heard: "${text}"`);
      handleVoiceCommand(text);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => { setIsListening(false); toast.error('Voice recognition error.'); };
    recognition.start();
  };

  return (
    <div className="fixed bottom-6 right-24 md:right-28 z-50 flex flex-col items-center gap-2">
      {transcript && isListening && (
        <div className="bg-card shadow-lg rounded-xl px-3 py-2 text-sm max-w-48 text-center border border-border absolute -top-12 whitespace-nowrap overflow-hidden text-ellipsis">
          🎤 {transcript}
        </div>
      )}
      <button
        onClick={startListening}
        className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg text-white ${isListening ? 'bg-red-500 animate-pulse-ring' : 'bg-primary hover:bg-primary/90'} transition-all`}
        title="Voice Command"
      >
        {isListening ? <MicOff size={20} /> : <Mic size={20} />}
      </button>
    </div>
  );
}
