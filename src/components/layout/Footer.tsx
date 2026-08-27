import React from 'react';
import { Sparkles, ShieldCheck, Heart, Github, ExternalLink, Activity } from 'lucide-react';

export function Footer({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <footer className="w-full border-t border-white/10 bg-white/5 backdrop-blur-xl text-xs text-gray-400 py-8 px-4 sm:px-6 lg:px-8">
      {/* Telemetry Status Bar */}
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 text-[10px] tracking-widest uppercase font-mono">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-gray-300">Engine: Gemini 2.5 Flash</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
            <span className="text-gray-300">Latency: 142ms</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <span className="text-gray-300">3D WebGL: 60 FPS</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-gray-500">Security: Client Sandboxed</span>
          <div className="flex items-center gap-2 bg-blue-600/20 px-3 py-1 rounded-full border border-blue-500/30 text-blue-300">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span>AI Assistant Ready</span>
          </div>
        </div>
      </div>

      {/* Navigation & Branding */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 pt-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-0.5 shadow-lg shadow-blue-500/20">
            <div className="w-full h-full bg-[#050508] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <div>
            <span className="font-bold text-white tracking-tight">SkillSphere AI</span>
            <p className="text-[11px] text-gray-500">Atmospheric Resume & Skill Gap Intelligence Platform</p>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-gray-400 text-xs">
          <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home</button>
          <button onClick={() => onNavigate('analyze')} className="hover:text-white transition-colors">Analyzer</button>
          <button onClick={() => onNavigate('skill-gap')} className="hover:text-white transition-colors">Skill Gap 3D</button>
          <button onClick={() => onNavigate('career-match')} className="hover:text-white transition-colors">Career Match</button>
          <button onClick={() => onNavigate('roadmap')} className="hover:text-white transition-colors">Roadmap</button>
          <button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">Dashboard</button>
          <button onClick={() => onNavigate('settings')} className="hover:text-white transition-colors flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Privacy Matrix</span>
          </button>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right text-[11px] text-gray-500">
          <p>© {new Date().getFullYear()} SkillSphere AI Career Platform.</p>
        </div>
      </div>
    </footer>
  );
}

