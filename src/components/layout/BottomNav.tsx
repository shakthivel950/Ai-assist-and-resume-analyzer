import React, { useState } from 'react';
import { 
  Compass, 
  FileText, 
  Layers, 
  MapPin, 
  Menu, 
  X, 
  Sparkles, 
  LayoutDashboard, 
  BookOpen, 
  Award, 
  Settings as SettingsIcon,
  Flame,
  Target,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface BottomNavProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export function BottomNav({ currentTab, onSelectTab }: BottomNavProps) {
  const { gamification, targetRole, setAssistantOpen, isDemoMode } = useApp();
  const [moreDrawerOpen, setMoreDrawerOpen] = useState(false);

  const primaryMobileTabs = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'analyze', label: 'Analyze', icon: FileText, badge: 'AI' },
    { id: 'skill-gap', label: 'Skill Gap', icon: Layers },
    { id: 'roadmap', label: 'Roadmap', icon: MapPin },
  ];

  const secondaryTabs = [
    { id: 'career-match', label: 'Career Match', icon: Sparkles, desc: 'Multi-role radar match' },
    { id: 'dashboard', label: 'Dashboard & XP', icon: LayoutDashboard, desc: 'Progress, streaks & badges' },
    { id: 'resume-improve', label: 'ATS Optimizer', icon: Award, desc: 'Bullet point rewriter & ATS score' },
    { id: 'resources', label: 'Learning Resources', icon: BookOpen, desc: 'Curated courses, docs & books' },
    { id: 'settings', label: 'Settings & Privacy', icon: SettingsIcon, desc: 'Target role, AI model & storage' },
  ];

  const handleSelect = (id: string) => {
    onSelectTab(id);
    setMoreDrawerOpen(false);
  };

  const isMoreActive = secondaryTabs.some(t => t.id === currentTab);

  return (
    <>
      {/* Mobile Sticky Bottom Navigation Bar (Visible only on < 640px) */}
      <nav 
        id="mobile-bottom-nav"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#070913]/95 backdrop-blur-2xl border-t border-slate-800/80 px-2 py-1.5 shadow-[0_-10px_25px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-center justify-around">
          {primaryMobileTabs.map(tab => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`mobile-tab-${tab.id}`}
                onClick={() => handleSelect(tab.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all ${
                  isActive 
                    ? 'text-cyan-400 font-bold' 
                    : 'text-slate-400 hover:text-slate-200 font-medium'
                }`}
              >
                {isActive && (
                  <span className="absolute -top-1.5 w-8 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                )}
                <div className="relative">
                  <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 text-cyan-400' : 'text-slate-400'}`} />
                  {tab.badge && (
                    <span className="absolute -top-1 -right-2 text-[8px] font-black px-1 rounded-full bg-cyan-500 text-slate-950">
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] mt-1 tracking-tight">{tab.label}</span>
              </button>
            );
          })}

          {/* More / Menu Button */}
          <button
            id="mobile-tab-more"
            onClick={() => setMoreDrawerOpen(!moreDrawerOpen)}
            className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all ${
              isMoreActive || moreDrawerOpen
                ? 'text-cyan-400 font-bold' 
                : 'text-slate-400 hover:text-slate-200 font-medium'
            }`}
          >
            {(isMoreActive || moreDrawerOpen) && (
              <span className="absolute -top-1.5 w-8 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            )}
            <Menu className={`w-5 h-5 transition-transform ${isMoreActive || moreDrawerOpen ? 'scale-110 text-cyan-400' : 'text-slate-400'}`} />
            <span className="text-[10px] mt-1 tracking-tight">More</span>
          </button>
        </div>
      </nav>

      {/* More Bottom Sheet Drawer */}
      {moreDrawerOpen && (
        <div 
          className="sm:hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex flex-col justify-end animate-fadeIn"
          onClick={() => setMoreDrawerOpen(false)}
        >
          <div 
            className="bg-[#0b0e1b] border-t border-slate-700/80 rounded-t-3xl p-5 space-y-4 max-h-[85vh] overflow-y-auto shadow-2xl animate-slideUp"
            onClick={e => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold text-xs">
                  SS
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">SkillSphere Navigation</h3>
                  <p className="text-[10px] text-slate-400">Target: <strong className="text-cyan-300">{targetRole?.title}</strong></p>
                </div>
              </div>
              <button 
                onClick={() => setMoreDrawerOpen(false)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Profile / Gamification Widget */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/20 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Flame className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white block">Level {gamification.level} ({gamification.levelName})</span>
                  <span className="text-[10px] text-slate-400 font-mono">{gamification.xp} XP</span>
                </div>
              </div>
              <button
                onClick={() => handleSelect('dashboard')}
                className="px-3 py-1 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-[11px] font-bold"
              >
                View XP
              </button>
            </div>

            {/* Additional Modules Grid */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block px-1">
                Explore Modules
              </span>
              <div className="grid grid-cols-1 gap-2">
                {secondaryTabs.map(item => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all ${
                        isActive
                          ? 'bg-cyan-500/20 border-cyan-500/40 text-white'
                          : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                          isActive ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-800 text-cyan-400'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold block text-white">{item.label}</span>
                          <span className="text-[10px] text-slate-400">{item.desc}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Action: Open AI Career Mentor */}
            <button
              onClick={() => {
                setMoreDrawerOpen(false);
                setAssistantOpen(true);
              }}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-950/60"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask AI Career Mentor</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
