import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  ExtractedResumeData, 
  JobRole, 
  SkillGapAnalysisResult, 
  GamificationState, 
  AssistantMessage,
  SkillItem
} from '../types';
import { 
  TARGET_JOB_ROLES, 
  DEMO_ARUN_KUMAR_RESUME, 
  INITIAL_GAMIFICATION_STATE, 
  computeSkillGapAnalysis,
  FALLBACK_ASSISTANT_ANSWERS
} from '../data/sampleData';
import { parseResumeClientSide, generateTenPointAgentReport } from '../utils/resumeParser';

interface AppContextType {
  // Resume & Job Role State
  resumeData: ExtractedResumeData | null;
  targetRole: JobRole;
  setTargetRole: (role: JobRole) => void;
  analysisResult: SkillGapAnalysisResult;
  isAnalyzing: boolean;
  analysisStage: number;
  
  // Actions
  uploadAndAnalyzeResume: (fileData: { name: string; size: string; content?: string }, customRole?: JobRole) => Promise<void>;
  updateSkillLevel: (skillId: string, newLevel: number) => void;
  toggleCheckpointCompleted: (checkpointId: string) => void;
  resetToDemoData: () => void;
  clearUserData: () => void;
  
  // Assistant
  assistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  assistantMessages: AssistantMessage[];
  sendAssistantMessage: (msg: string) => Promise<void>;
  
  // Gamification
  gamification: GamificationState;
  addXp: (amount: number, reason?: string) => void;
  
  // Settings & Preferences
  isDemoMode: boolean;
  setIsDemoMode: (isDemo: boolean) => void;
  quality3D: 'high' | 'balanced' | 'low';
  setQuality3D: (q: 'high' | 'balanced' | 'low') => void;
  reducedMotion: boolean;
  setReducedMotion: (r: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const ANALYSIS_STAGES = [
  { title: 'Reading Resume', desc: 'Parsing formatting, headers, contact intelligence & credentials' },
  { title: 'Extracting Skills', desc: 'Tokenizing programming languages, frameworks, databases & libraries' },
  { title: 'Understanding Experience', desc: 'Synthesizing project impact metrics, internships & roles' },
  { title: 'Comparing Job Requirements', desc: 'Benchmarking competencies against target industry role' },
  { title: 'Detecting Skill Gaps', desc: 'Classifying strong, partial, and critical missing skill nodes' },
  { title: 'Generating Career Roadmap', desc: 'Assembling tailored milestone phases & verified learning paths' }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [targetRole, setTargetRoleState] = useState<JobRole>(() => {
    const saved = localStorage.getItem('skillsphere_target_role');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.title && Array.isArray(parsed.requiredSkills)) {
          return parsed;
        }
      } catch (e) { /* use default */ }
    }
    return TARGET_JOB_ROLES[0]; // Full Stack Developer
  });

  const [resumeData, setResumeData] = useState<ExtractedResumeData | null>(() => {
    const saved = localStorage.getItem('skillsphere_resume');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.skills)) {
          return parsed;
        }
      } catch (e) { /* use default */ }
    }
    return DEMO_ARUN_KUMAR_RESUME;
  });

  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisStage, setAnalysisStage] = useState<number>(0);

  const [gamification, setGamification] = useState<GamificationState>(() => {
    const saved = localStorage.getItem('skillsphere_gamification');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.level === 'number') {
          return {
            ...INITIAL_GAMIFICATION_STATE,
            ...parsed,
            achievements: Array.isArray(parsed.achievements) ? parsed.achievements : INITIAL_GAMIFICATION_STATE.achievements,
          };
        }
      } catch (e) { /* use default */ }
    }
    return INITIAL_GAMIFICATION_STATE;
  });

  const [quality3D, setQuality3D] = useState<'high' | 'balanced' | 'low'>('high');
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [assistantOpen, setAssistantOpen] = useState<boolean>(false);

  const [assistantMessages, setAssistantMessages] = useState<AssistantMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: `Hello! I'm **SkillSphere AI**, your dedicated career intelligence mentor.\n\nI've analyzed your profile against the **${targetRole.title}** role. You currently have a **74% Job Readiness** score.\n\nHow can I help you accelerate your roadmap today?`,
      timestamp: 'Just now',
      suggestedPrompts: [
        'What skills should I learn next?',
        'How can I become a full-stack developer?',
        'Why is my job readiness score 74%?',
        'Which portfolio projects should I build?',
        'Improve my resume summary'
      ]
    }
  ]);

  // Compute live analysis result from current resume and target role
  const [analysisResult, setAnalysisResult] = useState<SkillGapAnalysisResult>(() => {
    return computeSkillGapAnalysis(resumeData || DEMO_ARUN_KUMAR_RESUME, targetRole);
  });

  // Recompute when resume or role updates
  useEffect(() => {
    if (resumeData) {
      const computed = computeSkillGapAnalysis(resumeData, targetRole);
      setAnalysisResult(computed);
      localStorage.setItem('skillsphere_resume', JSON.stringify(resumeData));
    }
    localStorage.setItem('skillsphere_target_role', JSON.stringify(targetRole));
  }, [resumeData, targetRole]);

  // Save gamification
  useEffect(() => {
    localStorage.setItem('skillsphere_gamification', JSON.stringify(gamification));
  }, [gamification]);

  const setTargetRole = (role: JobRole) => {
    setTargetRoleState(role);
    addXp(100, `Target role switched to ${role.title}`);
  };

  const addXp = (amount: number, reason?: string) => {
    setGamification(prev => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let newLevelName = prev.levelName;
      let nextLevelXp = prev.nextLevelXp;

      if (newXp >= prev.nextLevelXp) {
        newLevel += 1;
        newXp = newXp - prev.nextLevelXp;
        nextLevelXp = Math.round(prev.nextLevelXp * 1.3);

        const levelTitles = [
          'Novice Coder', 'Tech Apprentice', 'Skill Builder', 'Code Architect',
          'System Pioneer', 'Domain Specialist', 'Skill Explorer', 'Career Visionary',
          'Lead Innovator', 'Master Technologist'
        ];
        newLevelName = levelTitles[Math.min(newLevel - 1, levelTitles.length - 1)];

        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          // ignore in case window.confetti is disabled
        }
      }

      return {
        ...prev,
        level: newLevel,
        levelName: newLevelName,
        xp: newXp,
        nextLevelXp
      };
    });
  };

  const toggleCheckpointCompleted = (checkpointId: string) => {
    setAnalysisResult(prev => {
      if (!prev || !Array.isArray(prev.roadmap)) return prev;
      let toggled = false;
      const updatedRoadmap = prev.roadmap.map(phase => {
        if (!phase) return phase;
        const phaseCheckpoints = Array.isArray(phase.checkpoints) ? phase.checkpoints : [];
        return {
          ...phase,
          checkpoints: phaseCheckpoints.map(cp => {
            if (cp && cp.id === checkpointId) {
              toggled = true;
              const nextCompleted = !cp.completed;
              if (nextCompleted) {
                addXp(250, `Completed checkpoint: ${cp.title}`);
              }
              return { ...cp, completed: nextCompleted };
            }
            return cp;
          })
        };
      });

      return {
        ...prev,
        roadmap: updatedRoadmap
      };
    });
  };

  const updateSkillLevel = (skillId: string, newLevel: number) => {
    if (!resumeData || !Array.isArray(resumeData.skills)) return;
    const updatedSkills = resumeData.skills.map(s => {
      if (s && s.id === skillId) {
        return { ...s, userLevel: newLevel };
      }
      return s;
    });

    setResumeData({
      ...resumeData,
      skills: updatedSkills
    });
  };

  const uploadAndAnalyzeResume = async (
    fileData: { name: string; size: string; content?: string },
    customRole?: JobRole
  ) => {
    setIsAnalyzing(true);
    setAnalysisStage(0);

    const activeRole = customRole || targetRole;

    // Simulate 6 stage progression smoothly
    for (let stage = 0; stage < ANALYSIS_STAGES.length; stage++) {
      setAnalysisStage(stage);
      await new Promise(resolve => setTimeout(resolve, 600));
    }

    try {
      // Attempt backend AI call if server is running
      let parsedFromAI: any = null;
      if (fileData.content && fileData.content.length > 20) {
        try {
          const res = await fetch('/api/analyze-resume', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              resumeText: fileData.content,
              targetRoleTitle: activeRole.title
            })
          });
          const json = await res.json();
          if (json.data) {
            parsedFromAI = json.data;
          }
        } catch (e) {
          console.warn('Backend AI analysis endpoint unavailable, using local semantic extractor.');
        }
      }

      let finalResume: ExtractedResumeData;

      if (parsedFromAI) {
        finalResume = {
          personalInfo: {
            name: parsedFromAI.personalInfo?.name || 'Candidate',
            email: parsedFromAI.personalInfo?.email || 'candidate@example.com',
            phone: parsedFromAI.personalInfo?.phone || '+1 (555) 000-0000',
            location: parsedFromAI.personalInfo?.location || 'Remote / Hybrid',
            linkedin: parsedFromAI.personalInfo?.linkedin,
            github: parsedFromAI.personalInfo?.github,
            summary: parsedFromAI.personalInfo?.summary || 'Technical profile analyzed with SkillSphere AI.'
          },
          education: parsedFromAI.education || [],
          skills: (parsedFromAI.skills || []).map((s: any, idx: number) => ({
            id: `ai-skill-${idx}`,
            name: s.name,
            category: s.category || 'Programming',
            userLevel: s.userLevel || 75,
            requiredLevel: 80,
            status: s.userLevel >= 75 ? 'strong' : s.userLevel >= 40 ? 'partial' : 'missing',
            importance: 'high',
            gap: s.userLevel >= 75 ? 'none' : s.userLevel >= 40 ? 'medium' : 'high',
            learningTimeWeeks: Math.max(1, Math.ceil((80 - (s.userLevel || 50)) / 10)),
            description: s.description || `Extracted competency: ${s.name}`,
            verifiedInResume: true
          })),
          experience: parsedFromAI.experience || [],
          certifications: parsedFromAI.certifications || [],
          rawText: fileData.content || '',
          uploadedFileName: fileData.name,
          fileSize: fileData.size,
          uploadedAt: 'Just now'
        };
      } else {
        // High-fidelity semantic client-side parser strictly for THIS candidate
        finalResume = parseResumeClientSide(fileData.content || '', fileData.name, activeRole);
      }

      setResumeData(finalResume);
      setIsDemoMode(false);

      // Recompute analysis strictly for this candidate
      const computedResult = computeSkillGapAnalysis(finalResume, activeRole);
      if (parsedFromAI?.agentAnalysis) {
        computedResult.agentAnalysis = parsedFromAI.agentAnalysis;
      }
      setAnalysisResult(computedResult);

      // Add a fresh welcoming message for this candidate in the assistant
      setAssistantMessages([
        {
          id: `welcome-${Date.now()}`,
          sender: 'assistant',
          text: `👋 Hello **${finalResume.personalInfo.name}**!\n\nI have completed your strict 10-point AI resume audit against the **${activeRole.title}** role. Your Job Readiness score is **${computedResult.jobReadinessScore}%**.\n\nWould you like to review your 10-point analysis report, explore your skill gaps, or examine your customized learning roadmap?`,
          timestamp: 'Just now',
          suggestedPrompts: [
            'Show my 10-point AI audit report',
            'What are my key strengths and weaknesses?',
            'What skills should I learn first?',
            'How can I improve my resume score?'
          ]
        }
      ]);

      addXp(500, `Uploaded & analyzed resume for ${finalResume.personalInfo.name}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetToDemoData = () => {
    setResumeData(DEMO_ARUN_KUMAR_RESUME);
    setTargetRoleState(TARGET_JOB_ROLES[0]);
    setIsDemoMode(true);
    localStorage.removeItem('skillsphere_resume');
    localStorage.removeItem('skillsphere_target_role');
  };

  const clearUserData = () => {
    setResumeData(null);
    localStorage.clear();
    setGamification(INITIAL_GAMIFICATION_STATE);
  };

  const sendAssistantMessage = async (userText: string) => {
    const newMsg: AssistantMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: 'Just now'
    };

    setAssistantMessages(prev => [...prev, newMsg]);

    // Check server backend first
    try {
      const res = await fetch('/api/ask-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          context: {
            targetRole: targetRole.title,
            jobReadinessScore: `${analysisResult.jobReadinessScore}%`,
            detectedSkills: resumeData?.skills.map(s => s.name) || [],
            missingSkills: analysisResult.missingSkills.map(s => s.name)
          }
        })
      });
      const data = await res.json();
      if (data.reply) {
        setAssistantMessages(prev => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'assistant',
            text: data.reply,
            timestamp: 'Just now',
            source: 'ai'
          }
        ]);
        addXp(50, 'Consulted SkillSphere AI mentor');
        return;
      }
    } catch (e) {
      // Backend not available, proceed to fallback knowledge base
    }

    // Local semantic matching fallback
    const lower = userText.toLowerCase();
    const matched = FALLBACK_ASSISTANT_ANSWERS.find(item =>
      item.keywords.some(k => lower.includes(k))
    );

    const fallbackAnswer = matched
      ? matched.answer
      : `Based on your target role (**${targetRole.title}**) and current **${analysisResult.jobReadinessScore}% Job Readiness**, I recommend focusing on closing critical gaps in **${analysisResult.missingSkills.slice(0, 2).map(s => s.name).join(' & ') || 'modern cloud frameworks'}**.\n\nWould you like me to recommend tailored portfolio projects or optimize your ATS bullet points?`;

    const suggested = matched ? matched.suggestedPrompts : [
      'What skills should I learn next?',
      'Suggest portfolio projects',
      'Improve my resume summary'
    ];

    setTimeout(() => {
      setAssistantMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: fallbackAnswer,
          timestamp: 'Just now',
          suggestedPrompts: suggested,
          source: 'demo'
        }
      ]);
      addXp(50, 'Consulted SkillSphere AI mentor');
    }, 400);
  };

  return (
    <AppContext.Provider
      value={{
        resumeData,
        targetRole,
        setTargetRole,
        analysisResult,
        isAnalyzing,
        analysisStage,
        uploadAndAnalyzeResume,
        updateSkillLevel,
        toggleCheckpointCompleted,
        resetToDemoData,
        clearUserData,
        assistantOpen,
        setAssistantOpen,
        assistantMessages,
        sendAssistantMessage,
        gamification,
        addXp,
        isDemoMode,
        setIsDemoMode,
        quality3D,
        setQuality3D,
        reducedMotion,
        setReducedMotion
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
