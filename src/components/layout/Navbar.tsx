import React, { useState } from 'react';
import { 
  Sparkles, 
  FileText, 
  Compass, 
  Layers, 
  MapPin, 
  LayoutDashboard, 
  BookOpen, 
  Award, 
  Menu, 
  X, 
  CheckCircle2, 
  Flame, 
  Settings as SettingsIcon,
  Bot,
  Zap,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export function Navbar({ currentTab, onSelectTab }: NavbarProps) {
  const { gamification, isDemoMode, setAssistantOpen, targetRole } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'analyze', label: 'Resume Analyzer', icon: FileText },
    { id: 'skill-gap', label: 'Skill Gap', icon: Layers },
    { id: 'career-match', label: 'Career Match', icon: Sparkles },
    { id: 'roadmap', label: 'Learning Roadmap', icon: MapPin },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'resources', label: 'Resources', icon: BookOpen },
    { id: 'resume-improve', label: 'Resume Improve', icon: Award }
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 lg:px-8 py-3 bg-white/5 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <div 
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-0.5 shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-blue-300">
                SkillSphere AI
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-widest">
                Immersive 3D
              </span>
            </div>
            <p className="text-[10px] text-gray-400 hidden sm:block tracking-wide">
              Atmospheric Career Intelligence & Skill Gap Matrix
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-md">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Gamification Pill + AI Assistant + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Gamification Level & XP pill */}
          <div 
            onClick={() => onSelectTab('dashboard')}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 cursor-pointer hover:bg-white/10 transition-colors backdrop-blur-md"
            title="Your Career XP and Level"
          >
            <Flame className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span className="font-bold text-white">Lvl {gamification.level}</span>
            <span className="text-gray-600">|</span>
            <span className="text-blue-300 font-mono text-[11px]">{gamification.xp.toLocaleString()} XP</span>
          </div>

          {/* AI Career Assistant trigger button */}
          <button
            id="open-assistant-nav-btn"
            onClick={() => setAssistantOpen(true)}
            className="relative flex items-center gap-2 bg-blue-600/20 hover:bg-blue-600/30 px-3.5 py-1.5 rounded-full border border-blue-500/30 text-blue-300 text-xs font-semibold transition-all shadow-md shadow-blue-500/10"
          >
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="hidden sm:inline">AI Assistant</span>
          </button>

          {/* Analyze Resume CTA */}
          <button
            id="nav-analyze-resume-btn"
            onClick={() => onSelectTab('analyze')}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide transition-all shadow-lg shadow-blue-600/25 hover:scale-[1.02]"
          >
            <span>Analyze Resume</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Settings Icon */}
          <button
            id="nav-settings-btn"
            onClick={() => onSelectTab('settings')}
            className={`p-2 rounded-xl border transition-colors ${
              currentTab === 'settings' 
                ? 'bg-blue-600/20 border-blue-500/50 text-blue-300' 
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
            }`}
            title="Settings & Data Privacy"
          >
            <SettingsIcon className="w-4 h-4" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 xl:hidden rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden mt-3 pt-3 border-t border-slate-800/80 animate-fadeIn">
          <div className="grid grid-cols-2 gap-1.5 pb-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-slate-900/40 text-slate-400 hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 text-cyan-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-xs">
            <div className="flex items-center gap-2 text-amber-300">
              <Flame className="w-4 h-4" />
              <span>Level {gamification.level} ({gamification.xp} XP)</span>
            </div>
            <button
              onClick={() => {
                onSelectTab('analyze');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold"
            >
              Analyze Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
