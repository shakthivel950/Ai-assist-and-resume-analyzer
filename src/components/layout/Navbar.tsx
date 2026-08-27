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
  ArrowRight,
  Target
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
    { id: 'analyze', label: 'Resume Analyzer', icon: FileText, badge: 'AI' },
    { id: 'skill-gap', label: 'Skill Gap', icon: Layers },
    { id: 'career-match', label: 'Career Match', icon: Sparkles },
    { id: 'roadmap', label: 'Learning Roadmap', icon: MapPin },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'resources', label: 'Resources', icon: BookOpen },
    { id: 'resume-improve', label: 'Resume Improve', icon: Award }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070913]/90 backdrop-blur-xl border-b border-slate-800/80">
      {/* Top Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-3">
        {/* Brand Logo & Tagline */}
        <div 
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group select-none shrink-0"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-0.5 shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform flex items-center justify-center">
            <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-bold text-base sm:text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-blue-300">
                SkillSphere AI
              </span>
              <span className="hidden sm:inline-block text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-widest">
                3D Matrix
              </span>
            </div>
            <p className="text-[10px] text-gray-400 hidden md:block tracking-wide">
              Career Intelligence & Skill Gap Radar
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links (>= 1024px / lg) */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-md">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[9px] font-bold px-1 rounded-full bg-blue-400 text-slate-950">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Role pill + Gamification Pill + AI Assistant + Primary CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Active Target Role Badge (Hidden on very small screens, visible on tablet/desktop) */}
          <div 
            onClick={() => onSelectTab('settings')}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-900/80 border border-slate-700/80 text-[11px] text-slate-300 hover:border-slate-600 transition-colors cursor-pointer"
            title="Active Target Role"
          >
            <Target className="w-3 h-3 text-cyan-400" />
            <span className="max-w-[110px] truncate font-medium">{targetRole?.title || 'Target Role'}</span>
          </div>

          {/* Gamification Level & XP pill (Visible on tablet & desktop) */}
          <div 
            onClick={() => onSelectTab('dashboard')}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 cursor-pointer hover:bg-white/10 transition-colors backdrop-blur-md"
            title="Your Career XP and Level"
          >
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-bold text-white">Lvl {gamification.level}</span>
            <span className="text-gray-600">|</span>
            <span className="text-amber-300 font-mono text-[11px]">{gamification.xp.toLocaleString()} XP</span>
          </div>

          {/* AI Career Assistant trigger button */}
          <button
            id="open-assistant-nav-btn"
            onClick={() => setAssistantOpen(true)}
            className="relative flex items-center gap-1.5 sm:gap-2 bg-blue-600/20 hover:bg-blue-600/30 px-2.5 sm:px-3 py-1.5 rounded-full border border-blue-500/30 text-blue-300 text-xs font-semibold transition-all shadow-md shadow-blue-500/10"
            title="Open AI Career Mentor"
          >
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <Bot className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">AI Mentor</span>
          </button>

          {/* Analyze Resume CTA (Desktop & Tablet) */}
          <button
            id="nav-analyze-resume-btn"
            onClick={() => onSelectTab('analyze')}
            className="hidden sm:flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide transition-all shadow-md shadow-blue-600/25 hover:scale-[1.02]"
          >
            <span>Analyze</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Settings Icon */}
          <button
            id="nav-settings-btn"
            onClick={() => onSelectTab('settings')}
            className={`p-1.5 sm:p-2 rounded-xl border transition-colors ${
              currentTab === 'settings' 
                ? 'bg-blue-600/20 border-blue-500/50 text-blue-300' 
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
            }`}
            title="Settings & Data Privacy"
          >
            <SettingsIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tablet Sub-Navigation Bar (Visible on Tablet: sm to lg / 640px to 1023px) */}
      <div className="hidden sm:flex lg:hidden w-full overflow-x-auto no-scrollbar px-4 py-2 bg-slate-950/60 border-t border-slate-800/80">
        <div className="flex items-center gap-1.5 mx-auto max-w-full">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 border border-blue-400/40'
                    : 'text-slate-400 hover:text-white bg-slate-900/60 border border-slate-800/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
