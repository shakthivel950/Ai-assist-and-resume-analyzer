import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  FileText, 
  Target, 
  Rocket, 
  Layers, 
  CheckCircle2, 
  ChevronRight, 
  Bot, 
  ShieldCheck, 
  Flame, 
  TrendingUp, 
  Code2, 
  Cpu, 
  Terminal,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HeroCareerSphere } from '../components/3d/HeroCareerSphere';
import { TiltCard } from '../components/ui/TiltCard';
import { TARGET_JOB_ROLES } from '../data/sampleData';
import { getRoleIcon } from '../utils/iconHelpers';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { targetRole, setTargetRole, analysisResult, resetToDemoData } = useApp();

  return (
    <div className="w-full space-y-16 md:space-y-24 pb-20">
      {/* 1. Futuristic 3D Hero Section (Requirements #3 & #4) */}
      <section className="relative pt-6 md:pt-12">
        {/* Ambient background glows */}
        <div className="glow-orb-cyan top-0 -left-40" />
        <div className="glow-orb-purple top-20 right-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-left z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-blue-300 text-xs font-semibold backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                <span>Next-Gen 3D AI Career Intelligence</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Turn Your Resume <br />
                Into Your{' '}
                <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                  Career Trajectory.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-300 max-w-xl font-normal leading-relaxed">
                AI analyzes your resume, compares your skills with real job requirements, identifies what you&apos;re missing, and builds a personalized learning path.
              </p>

              {/* Tagline Badge */}
              <div className="text-xs font-medium text-gray-400 tracking-wider uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>See Your Skills. Discover Your Gaps. Build Your Future.</span>
              </div>

              {/* Hero CTA Action Group */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  id="hero-analyze-resume-cta"
                  onClick={() => onNavigate('analyze')}
                  className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center gap-2 shadow-xl shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span>Analyze My Resume</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="hero-explore-platform-cta"
                  onClick={() => onNavigate('skill-gap')}
                  className="px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold text-sm transition-all flex items-center gap-2 backdrop-blur-md"
                >
                  <span>Explore 3D Galaxy</span>
                  <Layers className="w-4 h-4 text-blue-400" />
                </button>

                <button
                  id="hero-load-demo-btn"
                  onClick={() => {
                    resetToDemoData();
                    onNavigate('skill-gap');
                  }}
                  className="text-xs text-blue-400 hover:text-blue-300 underline underline-offset-4 py-2 px-1"
                >
                  Load Sample Student Profile (Arun Kumar, 74%)
                </button>
              </div>

              {/* Instant Social / Validation Proof */}
              <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-xs text-gray-400">
                <div>
                  <strong className="text-white text-base block font-bold">12+</strong>
                  <span>Target Tech Roles</span>
                </div>
                <div>
                  <strong className="text-blue-400 text-base block font-bold">3D Visual</strong>
                  <span>Skill Gap Matrix</span>
                </div>
                <div>
                  <strong className="text-emerald-400 text-base block font-bold">Instant</strong>
                  <span>Custom Learning Path</span>
                </div>
              </div>
            </div>

            {/* Right 3D Interactive Career Sphere Canvas */}
            <div className="lg:col-span-6 relative flex justify-center items-center">
              <div className="w-full max-w-lg rounded-3xl relative">
                <HeroCareerSphere onExploreSkill={(skill) => onNavigate('skill-gap')} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visual Journey Concept: Resume → AI Brain → Skill Galaxy → Skill Gap → Learning Roadmap → Career (Requirement #29) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 md:p-8 rounded-3xl glass-panel-glow border-white/10 relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              Architectural Journey
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              The 3D AI Career Intelligence Cycle
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mt-1.5">
              Transform unstructured resume text into a dynamic, 3D interactive career trajectory in seconds.
            </p>
          </div>

          {/* Connected Flow Steps */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 relative">
            {[
              { title: '1. Resume', icon: FileText, desc: 'Upload PDF / DOCX' },
              { title: '2. AI Brain', icon: Cpu, desc: 'Gemini Neural Parse' },
              { title: '3. Skill Galaxy', icon: Sparkles, desc: '3D Node Projection' },
              { title: '4. Skill Gap', icon: Target, desc: 'Calculate Readiness' },
              { title: '5. Roadmap', icon: Rocket, desc: 'Curated Milestone Path' },
              { title: '6. Career', icon: TrendingUp, desc: 'Verified Job Match' },
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div 
                  key={idx} 
                  className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 text-center hover:border-blue-500/40 hover:bg-white/10 transition-all group backdrop-blur-md"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 mx-auto rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-2 group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-white truncate">{step.title}</h4>
                  <p className="text-[10px] sm:text-[11px] text-gray-400 mt-0.5">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 3D Feature Cards (Requirement #5) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block mb-2">
            Intelligence Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Precision Career Analytics
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Engineered with deep semantic tokenization and industry recruitment benchmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Resume Intelligence */}
          <TiltCard
            id="feature-card-resume-intelligence"
            glowColor="rgba(59, 130, 246, 0.3)"
            className="flex flex-col justify-between glass-panel"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-md">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Resume Intelligence</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Extract skills, education, projects, certifications and experience automatically with deep AI accuracy.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('analyze')}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              <span>Launch Resume Analyzer</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </TiltCard>

          {/* Card 2: Skill Gap Detection */}
          <TiltCard
            id="feature-card-skill-gap"
            glowColor="rgba(168, 85, 247, 0.25)"
            className="flex flex-col justify-between glass-panel"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shadow-md">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Skill Gap Detection</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Compare your validated profile with target role expectations to find missing critical skills.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('skill-gap')}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors"
            >
              <span>Explore Skill Radar</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </TiltCard>

          {/* Card 3: Dynamic Roadmap */}
          <TiltCard
            id="feature-card-roadmap"
            glowColor="rgba(34, 197, 94, 0.25)"
            className="flex flex-col justify-between glass-panel sm:col-span-2 lg:col-span-1"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-md">
                <Rocket className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Learning Roadmap</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Step-by-step weekly action plan with verified courses, documentation, and portfolio projects.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('roadmap')}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span>Generate Roadmap</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </TiltCard>
        </div>
      </section>

      {/* 4. Target Role Quick Picker Grid (Requirement #8 Preview) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 md:p-8 rounded-3xl glass-panel-glow border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-1">
                Target Role Benchmark
              </span>
              <h3 className="text-2xl font-bold text-white">Choose Your Destination Pathway</h3>
            </div>
            <button
              onClick={() => onNavigate('career-match')}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <span>Compare All 12 Roles</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {TARGET_JOB_ROLES.slice(0, 6).map((role) => {
              const isSelected = targetRole.id === role.id;
              return (
                <button
                  key={role.id}
                  id={`hero-role-select-${role.id}`}
                  onClick={() => setTargetRole(role)}
                  className={`p-3.5 rounded-2xl text-left transition-all border ${
                    isSelected
                      ? 'bg-blue-600/20 border-blue-400 text-white shadow-lg shadow-blue-600/20 scale-[1.03]'
                      : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      {getRoleIcon(role.id, "w-4 h-4 text-blue-400")}
                    </div>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />}
                  </div>
                  <h4 className="text-xs font-bold text-white line-clamp-1">{role.title}</h4>
                  <span className="text-[10px] text-blue-400 font-mono block mt-1">{role.avgSalary}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Bottom Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-blue-950/60 via-purple-950/40 to-slate-900/90 border border-white/10 text-center relative overflow-hidden shadow-2xl backdrop-blur-xl">
          <div className="ambient-orb-top opacity-30" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
            Ready to Discover Your Real Skill Gaps?
          </h2>
          <p className="text-gray-300 text-sm max-w-xl mx-auto mb-6">
            Upload your resume or start with our demo profile to test 3D skill orbit visualizations, ATS scoring, and custom roadmaps.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onNavigate('analyze')}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all hover:scale-105"
            >
              <FileText className="w-4 h-4" />
              <span>Upload Resume (PDF/DOCX)</span>
            </button>
            <button
              onClick={() => {
                resetToDemoData();
                onNavigate('dashboard');
              }}
              className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-sm font-semibold transition-all backdrop-blur-md"
            >
              <span>Explore Student Dashboard</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
