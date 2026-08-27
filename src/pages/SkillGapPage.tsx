import React, { useState } from 'react';
import { 
  Target, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Sparkles, 
  Download, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  Filter,
  BarChart3,
  TrendingUp,
  Cpu,
  ChevronDown,
  FileText,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SkillGalaxy3D } from '../components/3d/SkillGalaxy3D';
import { InteractiveSkillOrbitChart } from '../components/ui/InteractiveSkillOrbitChart';
import { AgentTenPointReportModal } from '../components/ui/AgentTenPointReportModal';
import { SkillItem } from '../types';

interface SkillGapPageProps {
  onNavigateToRoadmap: () => void;
}

export function SkillGapPage({ onNavigateToRoadmap }: SkillGapPageProps) {
  const { analysisResult, targetRole, resumeData } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'strong' | 'partial' | 'missing'>('all');
  const [visualizerMode, setVisualizerMode] = useState<'d3-orbit' | '3d-galaxy'>('d3-orbit');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkillModal, setSelectedSkillModal] = useState<SkillItem | null>(null);
  const [isAgentReportOpen, setIsAgentReportOpen] = useState(false);

  const {
    jobReadinessScore = 74,
    atsScore = 78,
    matchLevel = 'Moderate Match',
    estimatedTimeToBridge = '6-8 Weeks',
    strongSkills = [],
    partialSkills = [],
    missingSkills = [],
    skillsBreakdown = []
  } = analysisResult || {};

  const safeSkillsBreakdown = Array.isArray(skillsBreakdown) ? skillsBreakdown : [];
  const safeStrongSkills = Array.isArray(strongSkills) ? strongSkills : [];
  const safePartialSkills = Array.isArray(partialSkills) ? partialSkills : [];
  const safeMissingSkills = Array.isArray(missingSkills) ? missingSkills : [];

  const filteredSkills = safeSkillsBreakdown.filter(s => {
    if (!s) return false;
    const matchesFilter = activeTab === 'all' || s.status === activeTab;
    const matchesSearch = (s.name && s.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (s.category && s.category.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const handleExportReport = () => {
    const reportData = {
      applicant: resumeData?.personalInfo?.name || 'Candidate',
      targetRole: targetRole?.title || 'Target Role',
      jobReadinessScore: `${jobReadinessScore}%`,
      atsScore: `${atsScore}/100`,
      matchLevel,
      estimatedTime: estimatedTimeToBridge,
      strongSkills: safeStrongSkills.map(s => s?.name || ''),
      partialSkills: safePartialSkills.map(s => `${s?.name || ''} (${s?.userLevel || 0}% / Req ${s?.requiredLevel || 0}%)`),
      missingSkills: safeMissingSkills.map(s => `${s?.name || ''} (Req ${s?.requiredLevel || 0}%)`),
      generatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SkillSphere_Gap_Analysis_${targetRole.title.replace(/\s+/g, '_')}.json`;
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 3D Skill Intelligence</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skill Gap Radar & Readiness Matrix
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Benchmarked against <strong className="text-cyan-300">{targetRole.title}</strong> industry requirements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="view-10-point-report-btn"
            onClick={() => setIsAgentReportOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-900/60 to-purple-900/60 hover:from-indigo-800/80 hover:to-purple-800/80 border border-indigo-500/40 text-indigo-200 text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-950/50 transition-all"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>10-Point AI Audit Report</span>
          </button>

          <button
            id="export-gap-report-btn"
            onClick={handleExportReport}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Export JSON</span>
          </button>

          <button
            id="view-roadmap-cta-btn"
            onClick={onNavigateToRoadmap}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-950/60 transition-all"
          >
            <span>View Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 10-Point AI Agent Callout Card */}
      {analysisResult.agentAnalysis && (
        <div className="p-5 rounded-3xl bg-gradient-to-r from-blue-950/50 via-slate-900 to-indigo-950/40 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">AI Resume Analysis Agent • 10-Point Inspection Completed</h3>
                <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-[10px] font-bold">
                  Strict Isolation Active
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Evaluated candidate: <strong className="text-slate-200">{analysisResult.agentAnalysis.candidateProfile.name}</strong> • Resume Score: <strong className="text-cyan-400">{analysisResult.agentAnalysis.resumeScore}/100</strong> • Independent evaluation.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAgentReportOpen(true)}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shrink-0"
          >
            <FileText className="w-4 h-4" />
            <span>Open 10-Point Full Report</span>
          </button>
        </div>
      )}

      {/* Metric Cards Banner (Requirement #9) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Job Readiness Score Gauge */}
        <div className="p-5 rounded-3xl glass-panel-glow border-cyan-500/30 relative overflow-hidden flex items-center gap-4">
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            {/* SVG Circular Meter */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-cyan-400 transition-all duration-1000 ease-out"
                strokeDasharray={`${jobReadinessScore}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-lg font-black text-white">{jobReadinessScore}%</span>
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Job Readiness</span>
            <h3 className="text-base font-bold text-white mt-0.5">High Potential</h3>
            <span className="text-[11px] text-cyan-300 font-medium">{matchLevel}</span>
          </div>
        </div>

        {/* 2. ATS Match Score */}
        <div className="p-5 rounded-3xl glass-panel-interactive border-slate-800 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-950/80 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">ATS Match Score</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-2xl font-extrabold text-white">{atsScore}</span>
              <span className="text-xs text-slate-400">/ 100</span>
            </div>
            <span className="text-[11px] text-emerald-400 font-medium">Recruiter Filter Pass</span>
          </div>
        </div>

        {/* 3. Time to Bridge Gap */}
        <div className="p-5 rounded-3xl glass-panel-interactive border-slate-800 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-purple-950/80 border border-purple-500/40 flex items-center justify-center text-purple-400 shrink-0">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Estimated Bridge</span>
            <h3 className="text-lg font-extrabold text-white mt-0.5">{estimatedTimeToBridge}</h3>
            <span className="text-[11px] text-purple-300 font-medium">10-12 hrs/week pacing</span>
          </div>
        </div>

        {/* 4. Target Role Demand */}
        <div className="p-5 rounded-3xl glass-panel-interactive border-slate-800 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <TrendingUp className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Market Salary</span>
            <h3 className="text-lg font-extrabold text-emerald-400 mt-0.5">{targetRole.avgSalary}</h3>
            <span className="text-[11px] text-slate-400 font-medium">{targetRole.demandTrend} Demand in 2025</span>
          </div>
        </div>
      </div>

      {/* Interactive Skill Orbit & Galaxy Visualizer Section */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-cyan-400" />
            <div>
              <h2 className="text-xl font-bold text-white">Interactive Skill Competency Orbit</h2>
              <p className="text-xs text-gray-400">
                Visualizing verified competency levels vs {targetRole.title} job benchmarks via D3.js physics
              </p>
            </div>
          </div>

          {/* Visualizer Mode Toggle */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/5 border border-white/10">
            <button
              id="switch-to-d3-orbit-btn"
              onClick={() => setVisualizerMode('d3-orbit')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                visualizerMode === 'd3-orbit'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>D3 SVG Orbit Chart</span>
            </button>

            <button
              id="switch-to-3d-galaxy-btn"
              onClick={() => setVisualizerMode('3d-galaxy')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                visualizerMode === '3d-galaxy'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>3D WebGL Galaxy</span>
            </button>
          </div>
        </div>

        {visualizerMode === 'd3-orbit' ? (
          <InteractiveSkillOrbitChart 
            skills={skillsBreakdown}
            targetRoleTitle={targetRole.title}
            targetRoleScore={jobReadinessScore}
            onSelectSkill={(skill) => setSelectedSkillModal(skill)}
          />
        ) : (
          <SkillGalaxy3D 
            skills={skillsBreakdown} 
            targetRoleTitle={targetRole.title}
            onSelectSkill={(skill) => setSelectedSkillModal(skill)}
          />
        )}
      </section>

      {/* Categorized Skills Breakdown (Requirement #11) */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Comprehensive Skill Competency Matrix</h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Comparative benchmark between your verified resume experience and target role requirements.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'all' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              All ({skillsBreakdown.length})
            </button>
            <button
              onClick={() => setActiveTab('strong')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'strong' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-emerald-400 hover:text-emerald-300'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Strong ({strongSkills.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('partial')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'partial' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-amber-400 hover:text-amber-300'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Partial ({partialSkills.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('missing')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'missing' ? 'bg-rose-500 text-slate-950 font-bold' : 'text-rose-400 hover:text-rose-300'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Missing ({missingSkills.length})</span>
            </button>
          </div>
        </div>

        {/* Search input for skills */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter skills by keyword (e.g. Docker, TypeScript, React, SQL)..."
          className="w-full bg-slate-900/60 border border-slate-800 focus:border-cyan-500/50 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-slate-500 outline-none"
        />

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill) => {
            const isStrong = skill.status === 'strong';
            const isPartial = skill.status === 'partial';
            const isMissing = skill.status === 'missing';

            return (
              <div
                key={skill.id}
                id={`skill-card-${skill.id}`}
                className={`p-5 rounded-3xl glass-panel-interactive border flex flex-col justify-between ${
                  isStrong
                    ? 'border-emerald-500/30 hover:border-emerald-500/60'
                    : isPartial
                    ? 'border-amber-500/30 hover:border-amber-500/60'
                    : 'border-rose-500/30 hover:border-rose-500/60'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800">
                        {skill.category}
                      </span>
                      <h4 className="text-lg font-bold text-white mt-1.5">{skill.name}</h4>
                    </div>

                    <span className={`px-2 py-1 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                      isStrong
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                        : isPartial
                        ? 'bg-amber-950 text-amber-300 border border-amber-500/30'
                        : 'bg-rose-950 text-rose-300 border border-rose-500/30'
                    }`}>
                      {isStrong && <CheckCircle2 className="w-3 h-3" />}
                      {isPartial && <AlertTriangle className="w-3 h-3" />}
                      {isMissing && <XCircle className="w-3 h-3" />}
                      {isStrong ? 'Strong' : isPartial ? 'Partial' : 'Missing'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {skill.description}
                  </p>

                  {/* Level Comparison Bars (Requirement #11) */}
                  <div className="space-y-2 text-xs bg-slate-950/40 p-3 rounded-2xl border border-slate-800">
                    <div>
                      <div className="flex justify-between text-slate-300 mb-1">
                        <span>Your Level</span>
                        <span className="font-bold text-cyan-300">{skill.userLevel}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                          style={{ width: `${skill.userLevel}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>Required Level</span>
                        <span className="font-bold text-white">{skill.requiredLevel}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-slate-400 rounded-full"
                          style={{ width: `${skill.requiredLevel}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    {skill.learningTimeWeeks > 0 ? `${skill.learningTimeWeeks} weeks prep` : 'Mastered'}
                  </span>
                  <span className={`capitalize font-bold text-[11px] ${
                    skill.importance === 'critical' ? 'text-rose-400' : 'text-slate-400'
                  }`}>
                    {skill.importance} Priority
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Selected Skill Deep Dive Modal */}
      {selectedSkillModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-slate-950 border border-cyan-500/50 p-6 space-y-5 shadow-2xl relative">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800">
                  {selectedSkillModal.category} Domain
                </span>
                <h3 className="text-2xl font-bold text-white mt-1.5">{selectedSkillModal.name}</h3>
              </div>
              <button
                onClick={() => setSelectedSkillModal(null)}
                className="w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                title="Close modal"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedSkillModal.description}
            </p>

            {/* Benchmark vs Verified Stats */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Candidate Verified Competency</span>
                  <span className="font-bold text-cyan-300">{selectedSkillModal.userLevel}%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${selectedSkillModal.userLevel}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Target Industry Benchmark ({targetRole.title})</span>
                  <span className="font-bold text-white">{selectedSkillModal.requiredLevel}%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-400 rounded-full" style={{ width: `${selectedSkillModal.requiredLevel}%` }} />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-indigo-400" />
                {selectedSkillModal.learningTimeWeeks > 0 
                  ? `Est. ${selectedSkillModal.learningTimeWeeks} weeks bridging plan`
                  : 'Target proficiency met'}
              </span>

              <button
                onClick={() => {
                  setSelectedSkillModal(null);
                  onNavigateToRoadmap();
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md"
              >
                <span>Bridge in Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 10-Point AI Resume Agent Analysis Report Modal */}
      {analysisResult.agentAnalysis && (
        <AgentTenPointReportModal
          isOpen={isAgentReportOpen}
          onClose={() => setIsAgentReportOpen(false)}
          analysis={analysisResult.agentAnalysis}
          targetRole={targetRole}
          candidateName={resumeData?.personalInfo?.name || 'Applicant'}
        />
      )}
    </div>
  );
}
