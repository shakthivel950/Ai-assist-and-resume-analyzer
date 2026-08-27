import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  Minimize2, 
  Maximize2, 
  RefreshCw, 
  Lightbulb,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OrbAssistant3D } from '../3d/OrbAssistant3D';

export function FloatingAssistantModal() {
  const { 
    assistantOpen, 
    setAssistantOpen, 
    assistantMessages, 
    sendAssistantMessage, 
    targetRole, 
    analysisResult 
  } = useApp();

  const [inputVal, setInputVal] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (assistantOpen) {
      scrollToBottom();
    }
  }, [assistantMessages, assistantOpen]);

  if (!assistantOpen) {
    return (
      <button
        id="floating-ai-assistant-orb-btn"
        onClick={() => setAssistantOpen(true)}
        className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 p-2.5 sm:p-3 rounded-2xl bg-[#0a0b14]/90 hover:bg-slate-900 border border-cyan-500/40 shadow-2xl hover:scale-105 active:scale-95 transition-all group flex items-center gap-2.5 sm:gap-3 backdrop-blur-2xl"
        title="Open SkillSphere AI Mentor"
      >
        <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-cyan-500/20 animate-ping absolute" />
          <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 group-hover:rotate-12 transition-transform" />
        </div>
        <div className="text-left pr-1.5 hidden xs:block sm:block">
          <div className="text-xs font-bold text-white flex items-center gap-1.5">
            <span>AI Mentor</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <span className="text-[10px] text-cyan-300">Ask anything</span>
        </div>
      </button>
    );
  }

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim() || isSubmitting) return;

    setInputVal('');
    setIsSubmitting(true);
    try {
      await sendAssistantMessage(text.trim());
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickPrompts = [
    'Show my 10-point AI audit report',
    'What skills should I learn next?',
    'How can I become a full-stack developer?',
    'Why is my job readiness only 74%?',
    'Which projects should I build?',
    'Improve my resume summary',
    'Create an interview preparation plan'
  ];

  return (
    <div 
      id="floating-ai-assistant-window"
      className={`fixed z-50 transition-all duration-300 flex flex-col rounded-3xl bg-[#0a0b12]/98 border border-cyan-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl ${
        isExpanded 
          ? 'inset-2 sm:inset-6 md:inset-10' 
          : 'inset-x-2 bottom-16 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[440px] h-[540px] sm:h-[580px] max-h-[85vh]'
      }`}
    >
      {/* Assistant Header */}
      <div className="p-4 rounded-t-3xl bg-white/5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden">
            <OrbAssistant3D isThinking={isSubmitting} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-white">SkillSphere AI Mentor</h3>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold border border-emerald-500/30">
                Active
              </span>
            </div>
            <p className="text-[11px] text-gray-400">
              Target: <strong className="text-blue-300">{targetRole.title}</strong> ({analysisResult.jobReadinessScore}% Ready)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-gray-400">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg hover:text-white hover:bg-white/10 transition-colors"
            title={isExpanded ? 'Minimize Window' : 'Expand Window'}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            id="close-assistant-modal-btn"
            onClick={() => setAssistantOpen(false)}
            className="p-1.5 rounded-lg hover:text-white hover:bg-white/10 transition-colors"
            title="Close Assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {assistantMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4 text-blue-400" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-sm shadow-md'
                  : 'bg-white/5 text-gray-200 border border-white/10 rounded-tl-sm shadow-sm'
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.text}</div>

              {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-white/10 space-y-1.5">
                  <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider block">
                    Suggested Inquiries:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.suggestedPrompts.map((sp, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(sp)}
                        className="text-[11px] text-left px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 hover:text-blue-300 border border-white/10 text-gray-300 transition-all flex items-center gap-1"
                      >
                        <ChevronRight className="w-3 h-3 text-blue-400 shrink-0" />
                        <span>{sp}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shrink-0 mt-0.5 text-white font-bold text-xs">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isSubmitting && (
          <div className="flex gap-3 justify-start items-center text-xs text-blue-300">
            <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-blue-400 animate-spin" />
            </div>
            <span className="animate-pulse">Analyzing career matrix & synthesizing guidance...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts Drawer */}
      <div className="px-4 py-2 bg-black/40 border-t border-white/10 overflow-x-auto flex gap-1.5 scrollbar-none">
        {quickPrompts.slice(0, 3).map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-gray-300 hover:text-white border border-white/10 transition-colors shrink-0 flex items-center gap-1"
          >
            <Lightbulb className="w-3 h-3 text-amber-400" />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-black/60 border-t border-white/10 rounded-b-3xl flex items-center gap-2"
      >
        <input
          id="assistant-input-box"
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={`Ask about skills, roadmaps, or ${targetRole.title} prep...`}
          className="flex-1 bg-white/5 border border-white/10 focus:border-blue-500/50 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 outline-none transition-colors"
        />
        <button
          id="send-assistant-msg-btn"
          type="submit"
          disabled={!inputVal.trim() || isSubmitting}
          className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-blue-600/30"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
