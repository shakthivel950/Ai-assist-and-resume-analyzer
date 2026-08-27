import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Trash2, 
  RotateCcw, 
  Cpu, 
  Eye, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle,
  Lock,
  Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function SettingsPage() {
  const { 
    quality3D, 
    setQuality3D, 
    reducedMotion, 
    setReducedMotion, 
    resetToDemoData, 
    clearUserData,
    resumeData 
  } = useApp();

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleResetDemo = () => {
    resetToDemoData();
    setSuccessMessage('Successfully reset to Arun Kumar demo dataset.');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleDeleteAll = () => {
    clearUserData();
    setConfirmDelete(false);
    setSuccessMessage('All personal resume data and progress have been deleted.');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>System & Data Privacy Controls</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Platform Settings & Privacy
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Manage 3D performance rendering, privacy policies, and local data persistence.
        </p>
      </div>

      {successMessage && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* 1. Privacy & Data Control (Requirement #25) */}
      <div className="p-6 md:p-8 rounded-3xl glass-panel-glow border-slate-800 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Data Privacy & Security Guarantee</h3>
            <p className="text-xs text-slate-400">Your resume data belongs solely to you.</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
          <p>
            <strong>SkillSphere AI</strong> processes resume data securely with zero telemetry retention. All extracted skill graphs and roadmap progress are maintained strictly within your client-side browser storage and sandboxed memory.
          </p>
          <p className="text-slate-400">
            We never sell applicant information or use private candidate documents to train public foundation models.
          </p>
        </div>

        {/* Delete My Data Action (Requirement #25) */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-white">Delete All My Data</h4>
            <p className="text-xs text-slate-400">Purge uploaded files, extracted skills, and local cache permanently.</p>
          </div>

          {!confirmDelete ? (
            <button
              id="delete-my-data-btn"
              onClick={() => setConfirmDelete(true)}
              className="px-4 py-2.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/80 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-2 transition-all"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete My Data</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-rose-400 font-bold">Are you sure?</span>
              <button
                id="confirm-delete-my-data-btn"
                onClick={handleDeleteAll}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
              >
                Yes, Purge Everything
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. 3D Graphics & Performance Optimization (Requirement #27) */}
      <div className="p-6 md:p-8 rounded-3xl glass-panel-glow border-slate-800 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-950 border border-purple-500/40 flex items-center justify-center text-purple-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">3D Rendering & Graphics Performance</h3>
            <p className="text-xs text-slate-400">Optimized for standard student laptops and devices.</p>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <span className="text-slate-300 block mb-2 font-semibold">3D Canvas Quality Mode:</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(['high', 'balanced', 'low'] as const).map(q => (
                <button
                  key={q}
                  onClick={() => setQuality3D(q)}
                  className={`p-3 rounded-xl capitalize font-bold border text-center transition-all ${
                    quality3D === q
                      ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-md'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {q} {q === 'high' ? '(60 FPS)' : q === 'balanced' ? '(Adaptive)' : '(Battery Saver)'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <div>
              <span className="text-slate-200 font-bold block">Reduced Motion Mode</span>
              <span className="text-slate-400">Disables 3D camera sweeps and particle pulses.</span>
            </div>
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
              className="w-4 h-4 accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* 3. Demo Dataset Tools */}
      <div className="p-6 md:p-8 rounded-3xl glass-panel-interactive border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white">Sample Dataset Control</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Reset candidate profile to the default verified Arun Kumar dataset (UC Berkeley, 74% Full Stack Readiness).
          </p>
        </div>
        <button
          onClick={handleResetDemo}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 transition-colors shrink-0"
        >
          <RotateCcw className="w-4 h-4 text-cyan-400" />
          <span>Reload Sample Profile</span>
        </button>
      </div>
    </div>
  );
}
