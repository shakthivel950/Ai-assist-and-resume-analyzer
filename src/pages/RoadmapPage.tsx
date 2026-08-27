import React, { useState } from 'react';
import { 
  Rocket, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  Code2, 
  BookOpen, 
  HelpCircle, 
  Flame, 
  Sparkles, 
  ChevronRight, 
  Award, 
  FolderGit2, 
  Layers, 
  Lightbulb,
  Check,
  Download,
  FileDown,
  Loader2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateRoadmapPdf } from '../utils/roadmapPdfGenerator';

export function RoadmapPage() {
  const { analysisResult, targetRole, resumeData, toggleCheckpointCompleted, addXp } = useApp();
  const safeRoadmap = Array.isArray(analysisResult?.roadmap) ? analysisResult.roadmap : [];
  const safeProjectRecommendations = Array.isArray(analysisResult?.projectRecommendations) ? analysisResult.projectRecommendations : [];

  // Curated role interview prep questions
  const interviewQuestionsMap: Record<string, { technical: string[]; systemDesign: string[]; behavioral: string[] }> = {
    'Full Stack Developer': {
      technical: [
        'How does the event loop in Node.js handle asynchronous non-blocking I/O operations under high concurrency?',
        'Explain how React 18 concurrent rendering and Fiber architecture manage high-frequency state updates and reconciliations.',
        'Compare database indexing strategies in PostgreSQL (B-Tree vs GIN/GiST) and when to use composite vs partial indexes.',
        'How would you secure JSON Web Tokens (JWT) against XSS and CSRF attacks in a distributed web application?',
        'What are the trade-offs between server-side rendering (SSR), static site generation (SSG), and client-side rendering (CSR)?'
      ],
      systemDesign: [
        'Designing a Real-Time Collaborative Document Editor (WebSockets + CRDT)',
        'Architecting a Distributed Rate Limiter with Redis Token Bucket Algorithm',
        'Designing an Idempotent Payment Processing Gateway with Retry Dead-Letter Queues'
      ],
      behavioral: [
        'Describe a scenario where you had to debug a critical production latency spike under tight time constraints.',
        'How do you handle disagreements with engineering peers regarding architectural trade-offs vs shipment velocity?',
        'Tell me about a time you identified technical debt and successfully prioritized its refactor alongside product features.'
      ]
    },
    'AI/ML Engineer': {
      technical: [
        'Explain gradient vanishing and exploding problems in deep neural networks and how residual connections and LayerNorm mitigate them.',
        'How do you handle dataset drift, covariate shift, and concept drift in continuous production model inference?',
        'Explain attention mechanism mathematics in Transformer architectures (Scaled Dot-Product Attention vs Multi-Head Attention).',
        'What strategies do you use for distributed model training across multi-GPU nodes (DataParallel vs Pipeline Parallelism)?',
        'Compare quantization techniques (INT8, FP4, LoRA/QLoRA) for serving Large Language Models with low latency.'
      ],
      systemDesign: [
        'Real-Time Recommendation Engine with Vector Search & Embeddings Index (HNSW)',
        'Continuous Model Retraining Pipeline with Feature Store & Drift Monitoring',
        'High-Throughput LLM Inference Server with Batch Dynamic Request Queueing'
      ],
      behavioral: [
        'Tell me about an ML experiment that failed to meet target accuracy and how you pivoted.',
        'How do you communicate model uncertainty and false-positive risk to non-technical stakeholders?'
      ]
    }
  };

  const defaultInterviewPrep = {
    technical: [
      `Explain the core architecture and memory lifecycle principles relevant to ${targetRole.title}.`,
      `How do you diagnose performance bottlenecks and optimize latency for ${targetRole.title} systems?`,
      'Describe your approach to comprehensive unit, integration, and regression testing.',
      'How do you manage API versioning and backward compatibility across microservices?',
      'Explain your strategy for database schema migrations with zero downtime in production.'
    ],
    systemDesign: [
      `High-Availability Architecture for ${targetRole.title} Services`,
      'Caching Layers (Redis/CDN) & Cache Invalidation Strategies',
      'Observability Stack: Structured Logging, Distributed Tracing & Metric Alerting'
    ],
    behavioral: [
      'Tell me about a time you had to quickly learn an unfamiliar technology stack to deliver a critical milestone.',
      'How do you balance code quality, test coverage, and aggressive product roadmap deadlines?'
    ]
  };

  const activeInterviewPrep = interviewQuestionsMap[targetRole?.title || ''] || defaultInterviewPrep;

  const [activeSection, setActiveSection] = useState<'phases' | 'projects' | 'interview'>('phases');
  const [expandedPhaseId, setExpandedPhaseId] = useState<string>(safeRoadmap[0]?.id || 'phase-1');
  const [isExporting, setIsExporting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Calculate total roadmap progress
  const allCheckpoints = safeRoadmap.flatMap(p => Array.isArray(p?.checkpoints) ? p.checkpoints : []);
  const completedCount = allCheckpoints.filter(c => c && c.completed).length;
  const progressPercent = allCheckpoints.length > 0 ? Math.round((completedCount / allCheckpoints.length) * 100) : 0;

  const handleDownloadPdf = () => {
    try {
      setIsExporting(true);
      generateRoadmapPdf({
        analysisResult,
        targetRole,
        userName: resumeData?.personalInfo?.name || 'Candidate',
        resumeData
      });
      setIsExporting(false);
      setDownloadSuccess(true);
      addXp(150, 'Downloaded Personalized Roadmap PDF');
      setTimeout(() => setDownloadSuccess(false), 5000);
    } catch (err) {
      console.error('Error generating PDF:', err);
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header & Roadmap Summary */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Milestone Career Pathway</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Personalized Learning Roadmap
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Custom-calibrated path to master all required competencies for <strong className="text-cyan-300">{targetRole.title}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Download Roadmap Button */}
          <button
            id="download-roadmap-pdf-btn"
            onClick={handleDownloadPdf}
            disabled={isExporting}
            className={`px-5 py-3 rounded-2xl font-bold text-xs flex items-center gap-2.5 transition-all shadow-lg backdrop-blur-md cursor-pointer ${
              downloadSuccess
                ? 'bg-emerald-600 text-white shadow-emerald-600/30 border border-emerald-400/40'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-600/30 border border-blue-400/40 hover:scale-[1.02] active:scale-[0.98]'
            } disabled:opacity-60 disabled:cursor-not-allowed`}
            title="Export full roadmap as clean professional PDF"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Generating PDF...</span>
              </>
            ) : downloadSuccess ? (
              <>
                <Check className="w-4 h-4 text-white stroke-[3]" />
                <span>PDF Downloaded!</span>
              </>
            ) : (
              <>
                <FileDown className="w-4 h-4 text-white" />
                <span>Download Roadmap (PDF)</span>
              </>
            )}
          </button>

          {/* Global Progress Bar Card */}
          <div className="p-3.5 sm:p-4 rounded-2xl glass-panel-glow border-cyan-500/40 flex items-center gap-4">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Roadmap Completion</span>
                <span className="font-bold text-cyan-300 ml-2">{completedCount} of {allCheckpoints.length} Done ({progressPercent}%)</span>
              </div>
              <div className="w-36 sm:w-44 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
            <div className="w-9 h-9 rounded-xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold text-xs">
              {progressPercent}%
            </div>
          </div>
        </div>
      </div>

      {/* Success Notification Alert if recently downloaded */}
      {downloadSuccess && (
        <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 flex items-center justify-between gap-3 text-xs text-emerald-200 animate-fade-in backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              <strong>Roadmap Exported:</strong> Your custom 4-phase learning plan for <strong>{targetRole.title}</strong> has been saved to your downloads as a high-resolution PDF document.
            </span>
          </div>
          <button 
            onClick={() => setDownloadSuccess(false)}
            className="text-emerald-400 hover:text-emerald-200 text-xs underline font-semibold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Navigation Sub-Tabs: Phases vs Portfolio Projects vs Interview Prep */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800 w-full sm:max-w-md">
        <button
          id="roadmap-subtab-phases"
          onClick={() => setActiveSection('phases')}
          className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
            activeSection === 'phases' 
              ? 'bg-cyan-500 text-slate-950 shadow-md' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Phases</span>
        </button>

        <button
          id="roadmap-subtab-projects"
          onClick={() => setActiveSection('projects')}
          className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
            activeSection === 'projects' 
              ? 'bg-cyan-500 text-slate-950 shadow-md' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>Projects</span>
        </button>

        <button
          id="roadmap-subtab-interview"
          onClick={() => setActiveSection('interview')}
          className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
            activeSection === 'interview' 
              ? 'bg-cyan-500 text-slate-950 shadow-md' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Interview Prep</span>
        </button>
      </div>

      {/* SECTION 1: 4-Phase Chronological Roadmap (Requirement #14 & #15) */}
      {activeSection === 'phases' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {safeRoadmap.map((phase, pIdx) => {
              if (!phase) return null;
              const isExpanded = expandedPhaseId === phase.id;
              const phaseCheckpoints = Array.isArray(phase.checkpoints) ? phase.checkpoints : [];
              const phaseResources = Array.isArray(phase.resources) ? phase.resources : [];
              const phaseDoneCount = phaseCheckpoints.filter(c => c && c.completed).length;

              return (
                <div
                  key={phase.id || `phase-${pIdx}`}
                  id={`roadmap-phase-card-${phase.id || pIdx}`}
                  className="rounded-3xl glass-panel-glow border-slate-800 overflow-hidden transition-all"
                >
                  {/* Phase Header Accordion */}
                  <div
                    onClick={() => setExpandedPhaseId(isExpanded ? '' : phase.id)}
                    className="p-6 cursor-pointer hover:bg-slate-900/60 transition-colors flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-extrabold text-base">
                        0{pIdx + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-cyan-400 font-semibold">{phase.timeframe || `Phase ${pIdx + 1}`}</span>
                          <span className="text-slate-600">•</span>
                          <span className="text-xs text-slate-400">{phaseDoneCount}/{phaseCheckpoints.length} Checkpoints Done</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mt-0.5">{phase.title}</h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-400 hidden sm:inline">{phase.description}</span>
                      <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-90 text-cyan-400' : ''}`} />
                    </div>
                  </div>

                  {/* Phase Body */}
                  {isExpanded && (
                    <div className="p-6 space-y-6 bg-slate-950/40">
                      {/* Checkpoint list (Requirement #15) */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Milestone Checkpoints (Click to mark completed):
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {phaseCheckpoints.map(cp => (
                            <div
                              key={cp.id}
                              id={`checkpoint-item-${cp.id}`}
                              onClick={() => toggleCheckpointCompleted(cp.id)}
                              className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                                cp.completed
                                  ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-300 shadow-sm'
                                  : 'bg-slate-900/60 border-slate-800 text-slate-200 hover:border-cyan-500/40'
                              }`}
                            >
                              <div className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                cp.completed
                                  ? 'bg-emerald-500 text-slate-950 font-bold'
                                  : 'border border-slate-600 hover:border-cyan-400'
                              }`}>
                                {cp.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                              </div>

                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h5 className={`text-xs font-bold ${cp.completed ? 'line-through text-emerald-400' : 'text-white'}`}>
                                    {cp.title}
                                  </h5>
                                  <span className="text-[10px] text-slate-400 font-mono">{cp.estimatedHours}h</span>
                                </div>
                                <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                                  {cp.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Curated Resources for Phase (Requirement #16) */}
                      {phaseResources.length > 0 && (
                        <div className="pt-4 border-t border-slate-800/80 space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Curated Learning Resources for {phase.title}:</span>
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {phaseResources.map(res => (
                              <a
                                key={res.id}
                                href={res.url}
                                target="_blank"
                                rel="noreferrer"
                                className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/40 transition-all group flex flex-col justify-between"
                              >
                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                      res.type === 'course' ? 'bg-indigo-950 text-indigo-300' : res.type === 'video' ? 'bg-rose-950 text-rose-300' : 'bg-emerald-950 text-emerald-300'
                                    }`}>
                                      {res.type} {res.isFree ? '• Free' : ''}
                                    </span>
                                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                                  </div>
                                  <h5 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                                    {res.title}
                                  </h5>
                                  <span className="text-[11px] text-slate-400 block mt-0.5">{res.provider}</span>
                                </div>
                                <span className="text-[10px] text-cyan-400 font-mono mt-2 block">{res.duration}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 2: Real-World Portfolio Projects (Requirement #17) */}
      {activeSection === 'projects' && (
        <div className="space-y-6">
          <div className="text-left">
            <h2 className="text-2xl font-bold text-white">Recommended Standout Portfolio Projects</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Building these specific projects bridges critical skill gaps and provides verifiable proof for technical recruiters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {safeProjectRecommendations.map(project => {
              if (!project) return null;
              const safeSkillsDeveloped = Array.isArray(project.skillsDeveloped) ? project.skillsDeveloped : [];
              return (
                <div
                  key={project.id}
                  id={`project-card-${project.id}`}
                  className="p-6 rounded-3xl glass-panel-glow border-slate-800 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                        {project.difficulty} Project
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{project.estimatedHours}h to build</span>
                    </div>

                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{project.description}</p>

                    {/* Tech Stack Badges */}
                    <div>
                      <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">Target Skill:</span>
                      <span className="px-2 py-0.5 rounded-lg bg-blue-950/60 border border-blue-500/40 text-blue-300 text-[11px] font-mono">
                        {project.missingSkillTargeted}
                      </span>
                    </div>

                    {/* Skills Demonstrated */}
                    <div className="pt-2 border-t border-slate-800/80">
                      <span className="text-[11px] font-semibold text-cyan-400 block mb-1">Demonstrates:</span>
                      <ul className="text-xs text-slate-300 space-y-1">
                        {safeSkillsDeveloped.map((sk, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{sk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <a
                    href={project.githubGuideUrl || `https://github.com/topics/${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <FolderGit2 className="w-4 h-4" />
                    <span>Explore Architecture & Guide</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 3: Interview Preparation Module (Requirement #18) */}
      {activeSection === 'interview' && (
        <div className="space-y-6">
          <div className="text-left">
            <h2 className="text-2xl font-bold text-white">Target Interview Preparation Kit</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Top curated technical questions, system design fundamentals, and behavioral prompts for {targetRole.title}.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Technical Questions */}
            <div className="lg:col-span-8 p-6 rounded-3xl glass-panel-glow border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <span>Top Technical Interview Questions</span>
              </h3>

              <div className="space-y-3">
                {activeInterviewPrep.technical.map((q, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-400 font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-slate-200">{q}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Design & Behavioral Tips */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-3xl glass-panel-interactive border-slate-800 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purple-400" />
                  <span>System Design Topics</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {activeInterviewPrep.systemDesign.map((topic, idx) => (
                    <li key={idx} className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/40 border border-slate-800">
                      <span className="w-2 h-2 rounded-full bg-purple-400" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-3xl glass-panel-interactive border-slate-800 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Behavioral STAR Method</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {activeInterviewPrep.behavioral.map((prompt, idx) => (
                    <li key={idx} className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800">
                      &ldquo;{prompt}&rdquo;
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PDF Export Banner Card */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel-glow border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-purple-950/40">
        <div className="space-y-1.5 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <FileDown className="w-4 h-4" />
            <span>Offline Study & Portfolio Guide</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Export Your Complete {targetRole.title} Study Plan
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
            Generates a high-density, print-ready PDF containing all 4 phases, milestones, estimated hours, curated course links, standout projects, and technical interview questions.
          </p>
        </div>

        <button
          id="bottom-download-roadmap-pdf-btn"
          onClick={handleDownloadPdf}
          disabled={isExporting}
          className="shrink-0 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2.5 shadow-xl shadow-blue-600/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {isExporting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Building Document...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4 text-white" />
              <span>Export PDF Roadmap</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
