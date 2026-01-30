
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { Button } from './Button';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  messages, 
  onSendMessage, 
  isLoading,
  placeholder = "Exprimez votre vision..."
}) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-[650px] glass-panel rounded-[2rem] shadow-2xl overflow-hidden border border-white/50">
      <div className="bg-white/40 backdrop-blur-md p-6 border-b border-slate-200/50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <i className="fas fa-shield-halved text-xl"></i>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h2 className="font-extrabold text-slate-900 tracking-tight">Concierge Stratégique</h2>
            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">En ligne • Analyse IA</p>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto space-y-6 bg-white/20 scroll-smooth">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            <div 
              className={`max-w-[80%] p-5 rounded-3xl ${
                msg.role === 'user' 
                  ? 'bg-slate-900 text-white rounded-tr-none shadow-xl' 
                  : 'bg-white text-slate-700 rounded-tl-none premium-shadow border border-slate-100'
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed text-sm md:text-base font-medium">
                {msg.content}
              </p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-5 rounded-3xl rounded-tl-none border border-slate-100 flex gap-1.5 items-center">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 bg-white/50 border-t border-slate-200/50 flex gap-3 items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-white border border-slate-200 rounded-2xl py-4 px-6 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-700 placeholder-slate-400 font-medium"
          disabled={isLoading}
        />
        <Button type="submit" isLoading={isLoading} disabled={!input.trim()} className="h-[58px] w-[58px] !p-0">
          <i className="fas fa-arrow-right text-lg"></i>
        </Button>
      </form>
    </div>
  );
};
