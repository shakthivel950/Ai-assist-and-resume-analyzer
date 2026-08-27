import React, { useState, useRef } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  Briefcase, 
  Search, 
  FileCode, 
  RotateCcw,
  Zap,
  Info,
  ChevronRight
} from 'lucide-react';
import { useApp, ANALYSIS_STAGES } from '../context/AppContext';
import { TARGET_JOB_ROLES, DEMO_ARUN_KUMAR_RESUME } from '../data/sampleData';
import { NeuralNetworkAnalysis3D } from '../components/3d/NeuralNetworkAnalysis3D';
import { JobRole } from '../types';
import { getRoleIcon } from '../utils/iconHelpers';

interface ResumeUploadPageProps {
  onAnalysisFinished: () => void;
}

export function ResumeUploadPage({ onAnalysisFinished }: ResumeUploadPageProps) {
  const { 
    targetRole, 
    setTargetRole, 
    uploadAndAnalyzeResume, 
    isAnalyzing, 
    analysisStage, 
    resumeData,
    resetToDemoData
  } = useApp();

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string; content?: string } | null>({
    name: resumeData?.uploadedFileName || 'Arun_Kumar_Resume_2025.pdf',
    size: resumeData?.fileSize || '428 KB',
    content: ''
  });
  const [roleSearchQuery, setRoleSearchQuery] = useState('');
  const [customRoleInput, setCustomRoleInput] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [inputMode, setInputMode] = useState<'upload' | 'paste' | 'demo'>('upload');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    const sizeStr = file.size > 1024 * 1024 
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
      : `${Math.round(file.size / 1024)} KB`;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setSelectedFile({
        name: file.name,
        size: sizeStr,
        content: content || ''
      });
    };
    reader.readAsText(file);
  };

  const handleStartAnalysis = async () => {
    let contentToAnalyze = selectedFile?.content || pastedText;
    if (inputMode === 'paste' && pastedText.trim()) {
      contentToAnalyze = pastedText;
    }

    await uploadAndAnalyzeResume({
      name: selectedFile?.name || 'Uploaded_Resume.pdf',
      size: selectedFile?.size || '350 KB',
      content: contentToAnalyze
    }, targetRole);

    onAnalysisFinished();
  };

  const filteredRoles = TARGET_JOB_ROLES.filter(r => 
    r.title.toLowerCase().includes(roleSearchQuery.toLowerCase()) ||
    r.category.toLowerCase().includes(roleSearchQuery.toLowerCase())
  );

  const handleAddCustomRole = () => {
    if (!customRoleInput.trim()) return;
    const newCustomRole: JobRole = {
      id: `custom-${Date.now()}`,
      title: customRoleInput.trim(),
      category: 'Custom Role',
      description: `Targeting custom specialized role: ${customRoleInput.trim()}`,
      avgSalary: '$115,000 / yr',
      demandTrend: 'High',
      icon3dType: 'target',
      requiredSkills: [
        { name: 'Python', category: 'Programming', importance: 'high', requiredLevel: 80, description: 'Core coding' },
        { name: 'JavaScript', category: 'Programming', importance: 'high', requiredLevel: 80, description: 'Web logic' },
        { name: 'SQL', category: 'Databases', importance: 'high', requiredLevel: 75, description: 'Data queries' },
        { name: 'Git', category: 'Tools', importance: 'high', requiredLevel: 80, description: 'Collaboration' }
      ]
    };
    setTargetRole(newCustomRole);
    setCustomRoleInput('');
  };

  if (isAnalyzing) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <NeuralNetworkAnalysis3D 
          currentStageIndex={analysisStage} 
          stages={ANALYSIS_STAGES} 
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Stage 1 • 10-Point AI Resume Agent Inspection</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Upload Resume & Select Target Role
        </h1>
        <p className="text-slate-400 text-sm mt-2">
          Every candidate is analyzed independently with zero cross-session memory leakage. Generates a personalized 10-point audit report.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Upload Area & Document Status */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-3xl glass-panel-glow border-slate-800 space-y-5">
            {/* Tab Selection: Upload File vs Paste vs Demo */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                1. Resume Input
              </span>
              <div className="flex flex-wrap items-center gap-1 bg-slate-900 p-1 rounded-xl text-xs">
                <button
                  id="tab-upload-file"
                  onClick={() => setInputMode('upload')}
                  className={`px-2.5 sm:px-3 py-1 rounded-lg font-medium transition-all ${
                    inputMode === 'upload' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Upload File
                </button>
                <button
                  id="tab-paste-text"
                  onClick={() => setInputMode('paste')}
                  className={`px-2.5 sm:px-3 py-1 rounded-lg font-medium transition-all ${
                    inputMode === 'paste' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Paste Text
                </button>
                <button
                  id="tab-load-demo"
                  onClick={() => {
                    resetToDemoData();
                    setInputMode('demo');
                    setSelectedFile({
                      name: 'Arun_Kumar_Resume_2025.pdf',
                      size: '428 KB',
                      content: ''
                    });
                  }}
                  className={`px-2.5 sm:px-3 py-1 rounded-lg font-medium transition-all ${
                    inputMode === 'demo' ? 'bg-indigo-500 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Demo Profile
                </button>
              </div>
            </div>

            {inputMode === 'upload' && (
              <>
                {/* Drag and Drop Zone (Requirement #6) */}
                <div
                  id="resume-dropzone"
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`relative p-8 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-all ${
                    dragActive
                      ? 'border-cyan-400 bg-cyan-950/40 scale-[1.01]'
                      : 'border-slate-700 hover:border-cyan-500/50 bg-slate-900/40 hover:bg-slate-900/60'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />

                  {/* 3D-styled Document Icon visual */}
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 mb-3 shadow-lg shadow-cyan-950/60">
                    <Upload className="w-7 h-7 animate-pulse" />
                  </div>

                  <h3 className="text-base font-bold text-white mb-1">
                    Drag and drop your resume here, or <span className="text-cyan-400 underline">browse</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Supports <strong>PDF, DOCX, TXT</strong> files (Max 10MB)
                  </p>
                </div>
              </>
            )}

            {inputMode === 'paste' && (
              <div className="space-y-2">
                <label className="text-xs text-slate-400 block">
                  Paste raw resume text, markdown, or LinkedIn export:
                </label>
                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="e.g., Arun Kumar | arun@berkeley.edu | Education: B.S. CS UC Berkeley | Skills: Python, React, JavaScript, SQL, Git..."
                  rows={6}
                  className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-2xl p-4 text-xs text-slate-200 outline-none resize-none font-mono"
                />
              </div>
            )}

            {inputMode === 'demo' && (
              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-xs text-indigo-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-indigo-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Arun Kumar Sample Dataset Active</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Preloaded student profile: CS graduate from UC Berkeley. Validated skills in Python, JavaScript, React, SQL, Git. Targeting Full Stack Developer (74% readiness).
                </p>
              </div>
            )}

            {/* Document Ready Card (Requirement #6) */}
            {selectedFile && (
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-cyan-500/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white line-clamp-1">{selectedFile.name}</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                        Resume Ready
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">{selectedFile.size} • Ready for 3D parsing</span>
                  </div>
                </div>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs text-slate-400 hover:text-cyan-300 underline"
                >
                  Change
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Target Job Role Selection (Requirement #8) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl glass-panel-glow border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                2. Target Job Role
              </span>
              <span className="text-xs text-cyan-400 font-semibold">{targetRole.title}</span>
            </div>

            {/* Search Job Roles */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={roleSearchQuery}
                onChange={(e) => setRoleSearchQuery(e.target.value)}
                placeholder="Search roles (e.g. AI/ML, Cloud, Backend)..."
                className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white placeholder-slate-500 outline-none"
              />
            </div>

            {/* Roles List */}
            <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
              {filteredRoles.map(role => {
                const isSelected = targetRole.id === role.id;
                return (
                  <button
                    key={role.id}
                    id={`role-option-${role.id}`}
                    onClick={() => setTargetRole(role)}
                    className={`w-full p-3 rounded-xl text-left flex items-center justify-between transition-all border ${
                      isSelected
                        ? 'bg-cyan-950/80 border-cyan-400 text-white shadow-md shadow-cyan-950/60'
                        : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                        {getRoleIcon(role.id, "w-4 h-4 text-cyan-400")}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{role.title}</h4>
                        <span className="text-[10px] text-slate-400">{role.category} • {role.avgSalary}</span>
                      </div>
                    </div>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                  </button>
                );
              })}
            </div>

            {/* Custom Job Role Input */}
            <div className="pt-3 border-t border-slate-800">
              <label className="text-[11px] text-slate-400 block mb-1.5">
                Or enter custom target role:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customRoleInput}
                  onChange={(e) => setCustomRoleInput(e.target.value)}
                  placeholder="e.g., Quantum Computing Researcher"
                  className="flex-1 bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-xl px-3 py-1.5 text-xs text-white outline-none"
                />
                <button
                  onClick={handleAddCustomRole}
                  disabled={!customRoleInput.trim()}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 text-xs font-medium"
                >
                  Set
                </button>
              </div>
            </div>
          </div>

          {/* Big Action Button (Requirement #6) */}
          <button
            id="start-resume-analysis-btn"
            onClick={handleStartAnalysis}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm tracking-wide shadow-xl shadow-cyan-950/70 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>Analyze Resume & Calculate Skill Gap</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
