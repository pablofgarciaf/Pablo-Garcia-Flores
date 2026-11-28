'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Bot, Loader2, Send } from 'lucide-react';

const welcome = 'Soy Pablo IA. Puedo responder sobre mi experiencia, activos, procesos, automatización, IA, Excel, Apps Script, proyectos web y el CV. Si algo no está documentado, te lo diré sin inventar.';
const offlineMessage = 'SinergIA Tech está temporalmente deshabilitado. Para continuar, puedes comunicarte por uno de los medios directos disponibles en este portafolio.';

export default function ChatTab({ messages, setMessages }) {
  const [inputValue, setInputValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isGenerating]);

  const handleSendMessage = async (event) => {
    event.preventDefault();
    const userText = inputValue.trim();
    if (!userText || isGenerating) return;
    const nextMessages = [...messages, { role: 'user', text: userText }];
    setInputValue('');
    setMessages(nextMessages);
    setIsGenerating(true);
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages.map(({ role, text }) => ({ role, content: text })) }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Error de conexión');
      setMessages((current) => [...current, { role: 'assistant', text: result.answer }]);
    } catch (error) {
      console.error('Error del asistente:', error);
      setMessages((current) => [...current, { role: 'assistant', text: offlineMessage }]);
    } finally { setIsGenerating(false); }
  };

  return <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="mb-4 flex items-center justify-between shrink-0">
      <div><h2 className="text-2xl lg:text-3xl heading-main mb-1">SinergIA Asistente</h2><p className="text-xs text-slate-400">Asistente sobre experiencia, procesos, automatización e IA</p></div>
      <div className="p-2 bg-sky-500/10 rounded-full border border-sky-500/20"><Bot className="w-5 h-5 text-sky-400" /></div>
    </div>
    <div className="flex-1 bg-slate-950/50 rounded-[2rem] border border-white/5 p-4 lg:p-6 mb-4 overflow-y-auto max-h-[60vh] shadow-inner space-y-4 custom-scrollbar">
      {messages.length === 0 && <div className="max-w-[85%] rounded-2xl rounded-tl-sm p-4 text-sm leading-relaxed border bg-slate-800/50 text-slate-200 border-slate-700/50">{welcome}</div>}
      {messages.map((message, index) => <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-wrap border ${message.role === 'user' ? 'bg-sky-600/20 text-sky-50 border-sky-500/30 rounded-tr-sm' : 'bg-slate-800/50 text-slate-200 border-slate-700/50 rounded-tl-sm'}`}>{message.text}</div></div>)}
      {isGenerating && <div className="flex justify-start"><div className="flex items-center gap-3 rounded-2xl rounded-tl-sm border border-slate-700/50 bg-slate-800/50 p-4 text-slate-400"><Loader2 className="w-4 h-4 animate-spin text-sky-400" /><span className="text-[10px] uppercase tracking-[0.2em]">Consultando...</span></div></div>}
      <div ref={chatEndRef} />
    </div>
    <form onSubmit={handleSendMessage} className="flex gap-3 shrink-0"><input type="text" value={inputValue} onChange={(event) => setInputValue(event.target.value)} placeholder="Pregunta sobre mi experiencia o proyectos..." className="flex-1 rounded-2xl border border-white/10 bg-slate-900/50 px-5 py-4 text-sm text-white placeholder-slate-500 focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/50 backdrop-blur-md transition-all" /><button type="submit" disabled={isGenerating || !inputValue.trim()} className="flex items-center justify-center rounded-2xl bg-sky-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50 shadow-[0_0_20px_rgba(56,189,248,0.2)]" aria-label="Enviar pregunta"><Send className="w-4 h-4" /></button></form>
  </div>;
}
