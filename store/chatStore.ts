'use client';
import { create } from 'zustand';
import { ChatMessage } from '@/types';

interface ChatState {
  messages: ChatMessage[];
  isOpen: boolean;
  isTyping: boolean;
  addMessage: (msg: ChatMessage) => void;
  toggleChat: () => void;
  setTyping: (val: boolean) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>()((set) => ({
  messages: [{ id: 'init', role: 'bot', content: '👋 Hi! I\'m your HOSAPP Assistant. I can help with appointments, lab reports, blood bank info, bed availability, and more. How can I assist you?', timestamp: new Date().toISOString() }],
  isOpen: false,
  isTyping: false,
  addMessage: (msg) => set(s => ({ messages: [...s.messages, msg] })),
  toggleChat: () => set(s => ({ isOpen: !s.isOpen })),
  setTyping: (val) => set({ isTyping: val }),
  clearMessages: () => set({ messages: [] }),
}));
