import React from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Flame, 
  DollarSign, 
  Clock, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TARGET_JOB_ROLES } from '../data/sampleData';
import { getRoleIcon } from '../utils/iconHelpers';

interface CareerMatchPageProps {
  onNavigateToRoadmap: () => void;
}

export function CareerMatchPage({ onNavigateToRoadmap }: CareerMatchPageProps) {
  const { targetRole, setTargetRole, resumeData } = useApp();

  // Calculate dynamic readiness score for each role based on verified skills
  const roleComparisons = (TARGET_JOB_ROLES || []).map(role => {
    const required = Array.isArray(role?.requiredSkills) ? role.requiredSkills : [];
    let matchedScore = 0;
    const userSkills = Array.isArray(resumeData?.skills) ? resumeData.skills : [];

    required.forEach(reqSkill => {
      if (!reqSkill || !reqSkill.name) return;
      const userSkill = userSkills.find(
        s => s && s.name && s.name.toLowerCase() === reqSkill.name.toLowerCase()
      );
      if (userSkill) {
        const ratio = Math.min(1, (userSkill.userLevel || 60) / Math.max(1, reqSkill.requiredLevel || 70));
        matchedScore += ratio;
      }
    });

    const calculatedMatch = required.length > 0 ? Math.round((matchedScore / required.length) * 100) : 60;
    // Determine weeks to bridge
    const missingCount = required.filter(r => 
      !r || !r.name || !userSkills.some(s => s && s.name && s.name.toLowerCase() === r.name.toLowerCase())
    ).length;

    return {
      role,
      matchPercentage: Math.max(35, Math.min(95, calculatedMatch)),
      weeksNeeded: Math.max(2, missingCount * 3 + 2),
      isCurrentTarget: targetRole?.id === role?.id
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);

  const highestMatch = roleComparisons[0];
  const fastestPath = [...roleComparisons].sort((a, b) => a.weeksNeeded - b.weeksNeeded)[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Multi-Role Career Radar</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Role Match & Trajectory Analyzer
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Compare your verified skill matrix across 12 high-demand technology roles simultaneously.
          </p>
        </div>
      </div>

      {/* Highlights: Highest Match vs Fastest Path vs Market Leader */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card 1: Closest Match */}
        <div className="p-6 rounded-3xl glass-panel-glow border-emerald-500/40 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Highest Compatibility
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <h3 className="text-2xl font-black text-white">{highestMatch.role.title}</h3>
            <div className="flex items-baseline gap-2 my-2">
              <span className="text-3xl font-black text-emerald-400">{highestMatch.matchPercentage}%</span>
              <span className="text-xs text-slate-300">Readiness Score</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Closest to your current programming foundation. Requires only ~{highestMatch.weeksNeeded} weeks to reach full competency.
            </p>
          </div>
          <button
            onClick={() => setTargetRole(highestMatch.role)}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95"
          >
            <span>Set as Active Target</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 2: Fastest Path to Hire */}
        <div className="p-6 rounded-3xl glass-panel-interactive border-cyan-500/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Fastest Path to Hire
              </span>
              <Zap className="w-4 h-4 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-black text-white">{fastestPath.role.title}</h3>
            <div className="flex items-baseline gap-2 my-2">
              <span className="text-3xl font-black text-cyan-400">{fastestPath.weeksNeeded}</span>
              <span className="text-xs text-slate-300">Weeks to bridge gaps</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Streamlined curriculum focusing primarily on modern client-side architectures and testing libraries.
            </p>
          </div>
          <button
            onClick={() => setTargetRole(fastestPath.role)}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95"
          >
            <span>Switch to {fastestPath.role.title}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 3: Top Compensation */}
        <div className="p-6 rounded-3xl glass-panel-interactive border-purple-500/40 flex flex-col justify-between sm:col-span-2 lg:col-span-1">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
                Highest Yield Trajectory
              </span>
              <DollarSign className="w-4 h-4 text-purple-400" />
            </div>
            <h3 className="text-2xl font-black text-white">AI / Machine Learning Engineer</h3>
            <div className="flex items-baseline gap-2 my-2">
              <span className="text-3xl font-black text-purple-400">$140,000+</span>
              <span className="text-xs text-slate-300">Average Compensation</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              High market demand in generative AI, embeddings, and MLOps deployment architectures.
            </p>
          </div>
          <button
            onClick={() => {
              const aiRole = TARGET_JOB_ROLES.find(r => r.id === 'ai-engineer');
              if (aiRole) setTargetRole(aiRole);
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95"
          >
            <span>Target AI Career Path</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Comprehensive Multi-Role Comparative List (Requirement #13) */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">All 12 Career Role Benchmarks</h2>
        <div className="space-y-3">
          {roleComparisons.map(({ role, matchPercentage, weeksNeeded, isCurrentTarget }) => {
            return (
              <div
                key={role.id}
                id={`career-match-card-${role.id}`}
                className={`p-5 rounded-3xl glass-panel-interactive border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  isCurrentTarget 
                    ? 'border-cyan-400 bg-cyan-950/30 shadow-lg shadow-cyan-950/50' 
                    : 'border-slate-800'
                }`}
              >
                <div className="flex items-start gap-3.5 max-w-md">
                  <div className={`p-2.5 rounded-2xl flex items-center justify-center shrink-0 ${
                    isCurrentTarget 
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' 
                      : 'bg-slate-800/60 text-slate-400 border border-slate-700/40'
                  }`}>
                    {getRoleIcon(role.id, "w-5 h-5")}
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-bold text-white">{role.title}</h3>
                      {isCurrentTarget && (
                        <span className="px-2 py-0.5 rounded-full bg-cyan-500 text-slate-950 font-bold text-[10px]">
                          Active Target
                        </span>
                      )}
                      <span className="text-xs text-slate-400">{role.category}</span>
                    </div>
                    <p className="text-xs text-slate-300">{role.description}</p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-1">
                      <span>Est. Compensation: <strong className="text-emerald-400">{role.avgSalary}</strong></span>
                      <span>•</span>
                      <span>Growth: <strong className="text-cyan-400">{role.demandTrend}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Match Progress Gauge & Button */}
                <div className="w-full md:w-auto flex items-center gap-6 justify-between md:justify-end">
                  <div className="w-32 text-right">
                    <div className="flex items-baseline justify-end gap-1 mb-1">
                      <span className="text-xl font-extrabold text-white">{matchPercentage}%</span>
                      <span className="text-xs text-slate-400">Match</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          matchPercentage >= 75
                            ? 'bg-emerald-400'
                            : matchPercentage >= 55
                            ? 'bg-cyan-400'
                            : 'bg-amber-400'
                        }`}
                        style={{ width: `${matchPercentage}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">~{weeksNeeded} wks to ready</span>
                  </div>

                  <div className="flex gap-2">
                    {!isCurrentTarget ? (
                      <button
                        id={`select-target-role-${role.id}`}
                        onClick={() => setTargetRole(role)}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 text-xs font-semibold transition-all"
                      >
                        Target This Role
                      </button>
                    ) : (
                      <button
                        onClick={onNavigateToRoadmap}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs shadow-md"
                      >
                        View Roadmap
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
