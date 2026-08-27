import React from 'react';
import { 
  Flame, 
  Award, 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  Target, 
  User, 
  Mail, 
  MapPin, 
  BarChart3,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { getBadgeIcon } from '../utils/iconHelpers';

export function DashboardPage({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const { resumeData, targetRole, analysisResult, gamification, addXp } = useApp();

  const safeBadges = Array.isArray(gamification?.badges) ? gamification.badges : [];
  const unlockedBadgesCount = safeBadges.filter(b => b && b.unlocked).length;
  const totalBadgesCount = safeBadges.length;

  const candidateName = resumeData?.personalInfo?.name || 'Arun Kumar';
  const candidateEmail = resumeData?.personalInfo?.email || 'arun.kumar@berkeley.edu';
  const candidateLocation = resumeData?.personalInfo?.location || 'San Francisco, CA';

  // Trajectory Chart Data
  const readinessHistoryData = [
    { month: 'Month 1 (Base)', score: 45, benchmark: 50 },
    { month: 'Month 2 (Projects)', score: 58, benchmark: 65 },
    { month: 'Month 3 (Resume Ingestion)', score: 68, benchmark: 75 },
    { month: 'Current Status', score: analysisResult?.jobReadinessScore || 74, benchmark: 80 },
    { month: 'Roadmap Target', score: 95, benchmark: 90 },
  ];

  // Radar Skill Categories Data
  const radarData = [
    { subject: 'Frontend & UI', score: 85, fullMark: 100 },
    { subject: 'Backend & APIs', score: 75, fullMark: 100 },
    { subject: 'Databases & SQL', score: 70, fullMark: 100 },
    { subject: 'Cloud & DevOps', score: 50, fullMark: 100 },
    { subject: 'AI & Data Eng', score: 65, fullMark: 100 },
    { subject: 'Core CS / Algorithms', score: 80, fullMark: 100 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header Profile Banner (Requirement #19) */}
      <div className="p-6 md:p-8 rounded-3xl glass-panel-glow border-cyan-500/40 relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left Avatar & Details */}
          <div className="md:col-span-8 flex flex-wrap items-center gap-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-xl shadow-cyan-950/80">
              <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center text-cyan-400 font-extrabold text-2xl">
                {candidateName.charAt(0)}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{candidateName}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-xs font-bold">
                  {gamification.levelName}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {candidateEmail}</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {candidateLocation}</span>
                <span className="flex items-center gap-1.5 text-cyan-300 font-semibold"><Target className="w-3.5 h-3.5" /> Target: {targetRole.title}</span>
              </div>
            </div>
          </div>

          {/* Right Readiness Metric Callout */}
          <div className="md:col-span-4 flex items-center justify-start md:justify-end gap-3 border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-6">
            <div>
              <span className="text-xs text-slate-400 uppercase tracking-wider block">Overall Readiness</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-black text-cyan-400">{analysisResult.jobReadinessScore}%</span>
                <span className="text-xs text-slate-400">/ 100%</span>
              </div>
              <span className="text-[11px] text-emerald-400 font-medium">{analysisResult.matchLevel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gamification Hub (Requirement #20) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Level Card */}
        <div className="p-5 rounded-3xl glass-panel-interactive border-amber-500/30 flex items-center gap-4">
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-amber-950/80 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
            <Flame className="w-6 h-6 sm:w-7 sm:h-7 animate-bounce" style={{ animationDuration: '2s' }} />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Career Level</span>
            <h3 className="text-lg sm:text-xl font-black text-white truncate">Level {gamification.level}</h3>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
              <div 
                className="h-full bg-amber-400 rounded-full"
                style={{ width: `${Math.min(100, (gamification.xp / Math.max(1, gamification.nextLevelXp)) * 100)}%` }}
              />
            </div>
            <span className="text-[10px] text-amber-300 font-mono mt-0.5 block">{gamification.xp} / {gamification.nextLevelXp} XP</span>
          </div>
        </div>

        {/* Streak Card */}
        <div className="p-5 rounded-3xl glass-panel-interactive border-slate-800 flex items-center gap-4">
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-rose-950/80 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
            <Calendar className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Learning Streak</span>
            <h3 className="text-xl sm:text-2xl font-black text-white">{gamification.streakDays} Days</h3>
            <span className="text-[11px] text-emerald-400 truncate block">Consistency bonus +20%</span>
          </div>
        </div>

        {/* Badges Earned */}
        <div className="p-5 rounded-3xl glass-panel-interactive border-slate-800 flex items-center gap-4">
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-indigo-950/80 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
            <Award className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Badges Unlocked</span>
            <h3 className="text-xl sm:text-2xl font-black text-white">{unlockedBadgesCount} / {totalBadgesCount}</h3>
            <span className="text-[11px] text-cyan-300 truncate block">Next: Cloud Explorer</span>
          </div>
        </div>

        {/* Instant XP Boost Action */}
        <div className="p-5 rounded-3xl glass-panel-interactive border-slate-800 flex flex-col justify-between gap-3 sm:gap-0">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quick XP Action</span>
          <button
            onClick={() => addXp(150, 'Completed daily career readiness practice')}
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Claim +150 Daily XP</span>
          </button>
        </div>
      </div>

      {/* Analytics Visualizers (Charts with Recharts) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Readiness Trajectory Over Time */}
        <div className="lg:col-span-7 p-6 rounded-3xl glass-panel-glow border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Job Readiness Growth Curve</h3>
              <p className="text-xs text-slate-400">Simulated trajectory following the customized learning roadmap</p>
            </div>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" /> +29% Growth
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={readinessHistoryData}>
                <defs>
                  <linearGradient id="readinessGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#38bdf8', borderRadius: 12, fontSize: 12 }}
                  formatter={(val: number) => [`${val}%`, 'Readiness']}
                />
                <Area type="monotone" dataKey="score" stroke="#38bdf8" strokeWidth={3} fillOpacity={1} fill="url(#readinessGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Radar / Competency Distribution */}
        <div className="lg:col-span-5 p-6 rounded-3xl glass-panel-glow border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Competency Domain Radar</h3>
              <button
                onClick={() => onNavigate('skill-gap')}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 transition-colors"
              >
                <span>Launch D3 Orbit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-400">Multi-domain balance across candidate profile</p>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" fontSize={9} />
                <Radar name="Skills" dataKey="score" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-between">
            <span className="text-xs text-cyan-200">View real-time orbital benchmarks & physics</span>
            <button
              onClick={() => onNavigate('skill-gap')}
              className="px-3 py-1 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-[11px] font-bold shadow-sm"
            >
              Open Orbit Chart
            </button>
          </div>
        </div>
      </div>

      {/* Unlocked Badges Showcase */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Career Milestone Badges</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {safeBadges.map(badge => (
            <div
              key={badge.id}
              className={`p-4 rounded-2xl border text-center transition-all ${
                badge.unlocked
                  ? 'bg-slate-900/80 border-cyan-500/40 text-white shadow-md'
                  : 'bg-slate-950/40 border-slate-800/60 opacity-40 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-center mb-2.5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  badge.unlocked 
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                    : 'bg-slate-800/40 text-slate-500 border border-slate-700/30'
                }`}>
                  {getBadgeIcon(badge.icon || badge.title, "w-5 h-5")}
                </div>
              </div>
              <h4 className="text-xs font-bold line-clamp-1">{badge.title}</h4>
              <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{badge.description}</p>
              {badge.unlocked && (
                <span className="mt-2 inline-block text-[9px] font-bold text-emerald-400 uppercase tracking-wider">
                  Unlocked
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
