import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Copy, 
  Check, 
  Download, 
  Printer, 
  User, 
  GraduationCap, 
  Briefcase, 
  Award, 
  Code, 
  Target, 
  TrendingUp, 
  Lightbulb, 
  Compass, 
  ShieldCheck,
  Zap,
  Layers,
  BarChart3,
  X
} from 'lucide-react';
import { TenPointAgentAnalysis, JobRole } from '../../types';

interface AgentTenPointReportModalProps {
  analysis?: TenPointAgentAnalysis;
  targetRole: JobRole;
  candidateName: string;
  isOpen: boolean;
  onClose: () => void;
}

export function AgentTenPointReportModal({
  analysis,
  targetRole,
  candidateName,
  isOpen,
  onClose
}: AgentTenPointReportModalProps) {
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<'all' | 'profile' | 'skills' | 'scores' | 'gaps' | 'roadmap'>('all');

  if (!isOpen || !analysis) return null;

  const handleCopyMarkdown = () => {
    if (analysis.formattedMarkdown) {
      navigator.clipboard.writeText(analysis.formattedMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([analysis.formattedMarkdown], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = `${candidateName.replace(/\s+/g, '_')}_AI_Resume_Analysis_Report.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handlePrint = () => {
    window.print();
  };

  const categories = [
    { label: 'Technical Skills', score: analysis.categoryScores.technicalSkills, color: 'text-cyan-400', barBg: 'bg-cyan-500' },
    { label: 'Education', score: analysis.categoryScores.education, color: 'text-indigo-400', barBg: 'bg-indigo-500' },
    { label: 'Projects', score: analysis.categoryScores.projects, color: 'text-blue-400', barBg: 'bg-blue-500' },
    { label: 'Experience', score: analysis.categoryScores.experience, color: 'text-emerald-400', barBg: 'bg-emerald-500' },
    { label: 'Certifications', score: analysis.categoryScores.certifications, color: 'text-amber-400', barBg: 'bg-amber-500' },
    { label: 'Resume Quality', score: analysis.categoryScores.resumeQuality, color: 'text-purple-400', barBg: 'bg-purple-500' },
    { label: 'Job Readiness', score: analysis.categoryScores.overallJobReadiness, color: 'text-teal-400', barBg: 'bg-teal-500' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fadeIn">
      <div className="bg-[#090b14] border border-slate-700/80 rounded-3xl w-full max-w-5xl max-h-[94vh] flex flex-col shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden">
        
        {/* Modal Top Bar */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-800 bg-slate-900/60 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-cyan-950/50 shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">AI Resume Analysis Report</h2>
                <span className="px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-400 text-[9px] sm:text-[10px] font-bold tracking-wide uppercase">
                  10-Point Audit
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400">
                Candidate: <strong className="text-slate-200">{analysis.candidateProfile.name}</strong> • Target: <strong className="text-cyan-300">{targetRole.title}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={handleCopyMarkdown}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all"
              title="Copy Formatted Markdown Report"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden xs:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs transition-all flex items-center gap-1"
              title="Download Markdown File"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Download</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Source of Truth Notice */}
        <div className="px-4 sm:px-6 py-2 bg-blue-950/30 border-b border-blue-900/30 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] text-blue-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Candidate Isolation Enforced</strong>: Evaluated solely on the uploaded document. Missing sections marked &quot;Not mentioned&quot;.</span>
          </div>
          <span className="font-mono text-[10px] text-slate-400">Score: {analysis.resumeScore}/100</span>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 sm:space-y-8 print:p-0">
          
          {/* Top Score Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Overall Score Card */}
            <div className="md:col-span-4 p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/80 to-cyan-950/30 border border-cyan-500/30 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider block mb-1">
                  3. Overall Resume Score
                </span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-4xl font-extrabold text-white tracking-tight">{analysis.resumeScore}</span>
                  <span className="text-sm font-semibold text-slate-400">/ 100</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Readiness Tier:</span>
                <span className={`font-bold px-2 py-0.5 rounded-md ${
                  analysis.resumeScore >= 80 ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                  analysis.resumeScore >= 60 ? 'bg-amber-950 text-amber-400 border border-amber-500/30' :
                  'bg-rose-950 text-rose-400 border border-rose-500/30'
                }`}>
                  {analysis.resumeScore >= 80 ? 'High Competency' : analysis.resumeScore >= 60 ? 'Competitive Baseline' : 'Needs Development'}
                </span>
              </div>
            </div>

            {/* 4. Category Scores */}
            <div className="md:col-span-8 p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                4. Category Scores Breakdown
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                {categories.map((cat, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 font-medium">{cat.label}</span>
                      <span className={`font-bold ${cat.color}`}>{cat.score}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${cat.barBg} transition-all duration-500`} 
                        style={{ width: `${cat.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 1. Candidate Profile */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <User className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                1. Candidate Profile
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/60 space-y-1">
                <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-400" /> Candidate Name
                </span>
                <p className="text-white font-bold">{analysis.candidateProfile.name}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/60 space-y-1">
                <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-400" /> Education
                </span>
                <p className={`${analysis.candidateProfile.education === 'Not mentioned' ? 'text-amber-400 italic' : 'text-slate-200'}`}>
                  {analysis.candidateProfile.education}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/60 space-y-1">
                <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-400" /> Experience
                </span>
                <p className={`${analysis.candidateProfile.experience === 'Not mentioned' ? 'text-amber-400 italic' : 'text-slate-200'}`}>
                  {analysis.candidateProfile.experience}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/60 space-y-1">
                <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-400" /> Certifications
                </span>
                <p className={`${analysis.candidateProfile.certifications === 'Not mentioned' ? 'text-amber-400 italic' : 'text-slate-200'}`}>
                  {analysis.candidateProfile.certifications}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/60 space-y-1">
                <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5 text-cyan-400" /> Projects
                </span>
                <p className={`${analysis.candidateProfile.projects === 'Not mentioned' ? 'text-amber-400 italic' : 'text-slate-200'}`}>
                  {analysis.candidateProfile.projects}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/60 space-y-1">
                <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-purple-400" /> Internships
                </span>
                <p className={`${analysis.candidateProfile.internships === 'Not mentioned' ? 'text-amber-400 italic' : 'text-slate-200'}`}>
                  {analysis.candidateProfile.internships}
                </p>
              </div>
            </div>
          </div>

          {/* 2. Technical Skill Analysis */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Code className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                2. Technical Skill Analysis
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {/* Strong Skills */}
              <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Strong Skills
                </span>
                <div className="space-y-1">
                  {analysis.technicalSkillAnalysis.strongSkills.length > 0 ? (
                    analysis.technicalSkillAnalysis.strongSkills.map((sk, i) => (
                      <div key={i} className="text-slate-200 bg-emerald-950/40 px-2 py-1 rounded text-[11px] border border-emerald-500/20">
                        {sk}
                      </div>
                    ))
                  ) : (
                    <span className="text-slate-500 italic text-[11px]">None verified above 75%</span>
                  )}
                </div>
              </div>

              {/* Intermediate Skills */}
              <div className="p-3.5 rounded-xl bg-blue-950/20 border border-blue-500/30 space-y-2">
                <span className="text-blue-400 font-bold flex items-center gap-1.5">
                  <Zap className="w-4 h-4" /> Intermediate Skills
                </span>
                <div className="space-y-1">
                  {analysis.technicalSkillAnalysis.intermediateSkills.length > 0 ? (
                    analysis.technicalSkillAnalysis.intermediateSkills.map((sk, i) => (
                      <div key={i} className="text-slate-200 bg-blue-950/40 px-2 py-1 rounded text-[11px] border border-blue-500/20">
                        {sk}
                      </div>
                    ))
                  ) : (
                    <span className="text-slate-500 italic text-[11px]">None identified</span>
                  )}
                </div>
              </div>

              {/* Weak Skills */}
              <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                <span className="text-amber-400 font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Weak Skills
                </span>
                <div className="space-y-1">
                  {analysis.technicalSkillAnalysis.weakSkills.length > 0 ? (
                    analysis.technicalSkillAnalysis.weakSkills.map((sk, i) => (
                      <div key={i} className="text-slate-200 bg-amber-950/40 px-2 py-1 rounded text-[11px] border border-amber-500/20">
                        {sk}
                      </div>
                    ))
                  ) : (
                    <span className="text-slate-500 italic text-[11px]">None identified</span>
                  )}
                </div>
              </div>

              {/* Missing Skills */}
              <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
                <span className="text-rose-400 font-bold flex items-center gap-1.5">
                  <X className="w-4 h-4" /> Missing Skills
                </span>
                <div className="space-y-1">
                  {analysis.technicalSkillAnalysis.missingSkills.length > 0 ? (
                    analysis.technicalSkillAnalysis.missingSkills.map((sk, i) => (
                      <div key={i} className="text-slate-200 bg-rose-950/40 px-2 py-1 rounded text-[11px] border border-rose-500/20">
                        {sk}
                      </div>
                    ))
                  ) : (
                    <span className="text-slate-500 italic text-[11px]">All required skills present</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 5 & 6. Strengths and Weaknesses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 5. Strengths */}
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 border-b border-slate-800 pb-2.5">
                <CheckCircle2 className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider">5. Key Strengths</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {analysis.strengths.map((str, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold mt-0.5">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 6. Weaknesses */}
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 border-b border-slate-800 pb-2.5">
                <AlertTriangle className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider">6. Key Weaknesses & Missing Info</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {analysis.weaknesses.map((w, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold mt-0.5">•</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 7. Skill Gap Analysis */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  7. Skill Gap Analysis (Target: {targetRole.title})
                </h3>
              </div>
              <span className="text-xs text-slate-400">{analysis.skillGapAnalysis.length} Core Requirements</span>
            </div>

            <div className="space-y-2.5">
              {analysis.skillGapAnalysis.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{item.skill}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.status.toLowerCase().includes('proficient') ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                        item.status.toLowerCase().includes('partial') ? 'bg-amber-950 text-amber-400 border border-amber-500/30' :
                        'bg-rose-950 text-rose-400 border border-rose-500/30'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[11px] leading-relaxed">{item.gapDetail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 8. Personalized Recommendations */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                8. Personalized Recommendations
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {analysis.personalizedRecommendations.map((rec, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-3">
                  <span className="w-5 h-5 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold shrink-0 text-[10px]">
                    {i + 1}
                  </span>
                  <p className="text-slate-200 leading-relaxed">{rec}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 9. Learning Roadmap */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Compass className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                9. Prioritized Learning Roadmap
              </h3>
            </div>

            <div className="space-y-3">
              {analysis.learningRoadmap.map((step, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-400 flex items-center justify-center font-bold text-[11px]">
                        {idx + 1}
                      </span>
                      <h4 className="font-bold text-white text-sm">{step.skill}</h4>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      step.priority === 'High' ? 'bg-rose-950 text-rose-400 border border-rose-500/30' :
                      step.priority === 'Medium' ? 'bg-amber-950 text-amber-400 border border-amber-500/30' :
                      'bg-blue-950 text-blue-400 border border-blue-500/30'
                    }`}>
                      {step.priority} Priority
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
                    <div>
                      <span className="text-slate-500 font-semibold block">Why it is needed:</span>
                      <p className="text-slate-300">{step.whyNeeded}</p>
                    </div>
                    <div>
                      <span className="text-slate-500 font-semibold block">Suggested learning area:</span>
                      <p className="text-cyan-300 font-medium">{step.suggestedLearningArea}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 10. Final Assessment */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-slate-900 border border-blue-500/30 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                10. Final Assessment
              </h3>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed italic bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              "{analysis.finalAssessment}"
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between text-xs">
          <div className="text-slate-400 flex items-center gap-1.5">
            <span>SkillSphere AI Core • Independent Candidate Evaluation Engine</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all"
          >
            Close Report
          </button>
        </div>

      </div>
    </div>
  );
}
