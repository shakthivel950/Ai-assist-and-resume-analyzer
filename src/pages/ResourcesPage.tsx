import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  ExternalLink, 
  Sparkles, 
  Filter, 
  Video, 
  FileText, 
  Code2, 
  Layers, 
  Award,
  CheckCircle2,
  Star
} from 'lucide-react';
import { CURATED_LEARNING_RESOURCES } from '../data/sampleData';
import { useApp } from '../context/AppContext';

export function ResourcesPage() {
  const { targetRole } = useApp();
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const difficulties = ['all', 'Beginner', 'Intermediate', 'Advanced'];
  const types = ['all', 'Course', 'Tutorial', 'Documentation', 'Practice'];

  const filteredResources = CURATED_LEARNING_RESOURCES.filter(res => {
    const matchesDiff = selectedDifficulty === 'all' || res.difficulty === selectedDifficulty;
    const matchesType = selectedType === 'all' || res.type === selectedType;
    const matchesSearch = res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          res.skill.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          res.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiff && matchesType && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Upskilling Hub</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Verified Learning Resources
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Top-rated tutorials, open-source certifications, interactive sandboxes, and official documentation.
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="p-6 rounded-3xl glass-panel-glow border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative flex-1 min-w-[260px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by skill, topic, or provider (e.g. Docker, TypeScript, freeCodeCamp)..."
              className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white placeholder-slate-500 outline-none"
            />
          </div>

          {/* Type toggles */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-900 p-1 rounded-xl text-xs">
            {types.map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-2.5 sm:px-3 py-1 rounded-lg capitalize font-medium transition-all ${
                  selectedType === type ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
          {difficulties.map(diff => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedDifficulty === diff
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {diff === 'all' ? 'All Difficulties' : `${diff} Level`}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid (Requirement #21 & #22) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.map(res => (
          <div
            key={res.id}
            id={`resource-card-${res.id}`}
            className="p-6 rounded-3xl glass-panel-interactive border border-slate-800 flex flex-col justify-between space-y-4 group hover:border-cyan-500/40"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  res.type === 'Course'
                    ? 'bg-indigo-950 text-indigo-300 border border-indigo-500/30'
                    : res.type === 'Tutorial'
                    ? 'bg-rose-950 text-rose-300 border border-rose-500/30'
                    : res.type === 'Documentation'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                    : 'bg-amber-950 text-amber-300 border border-amber-500/30'
                }`}>
                  {res.type}
                </span>

                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span className="flex items-center gap-1 text-amber-400 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {res.rating}
                  </span>
                  <span>({res.duration})</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                {res.name}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                {res.description}
              </p>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                <span>By <strong>{res.provider}</strong></span>
                <span className={`font-bold ${res.isFree ? 'text-emerald-400' : 'text-slate-300'}`}>
                  {res.isFree ? '100% Free' : 'Free / Paid Tier'}
                </span>
              </div>
            </div>

            <a
              href={res.link}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-slate-950 border border-slate-700 hover:border-transparent text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <span>Access Learning Resource</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

