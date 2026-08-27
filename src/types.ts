export type SkillStatus = 'strong' | 'partial' | 'missing';
export type SkillImportance = 'critical' | 'high' | 'medium' | 'low';
export type SkillGapLevel = 'none' | 'low' | 'medium' | 'high';
export type SkillCategory = 'Programming' | 'Web Development' | 'Databases' | 'AI/ML' | 'Cloud' | 'Tools' | 'Soft Skills' | 'Other';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  userLevel: number; // 0 - 100
  requiredLevel: number; // 0 - 100
  status: SkillStatus;
  importance: SkillImportance;
  gap: SkillGapLevel;
  learningTimeWeeks: number;
  description: string;
  verifiedInResume?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  graduationYear: string;
  gpa?: string;
  honors?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate: string;
  type: 'internship' | 'job' | 'project' | 'research';
  description: string[];
  skillsUsed: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
}

export interface ExtractedResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
    summary: string;
  };
  education: EducationItem[];
  skills: SkillItem[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  rawText?: string;
  uploadedFileName?: string;
  fileSize?: string;
  uploadedAt?: string;
}

export interface JobRole {
  id: string;
  title: string;
  category: string;
  description: string;
  avgSalary: string;
  demandTrend: 'High' | 'Very High' | 'Moderate';
  icon3dType: string;
  requiredSkills: {
    name: string;
    category: SkillCategory;
    importance: SkillImportance;
    requiredLevel: number;
    description: string;
  }[];
}

export interface CareerMatchItem {
  roleId: string;
  title: string;
  category: string;
  matchScore: number;
  strongSkillsCount: number;
  partialSkillsCount: number;
  missingSkillsCount: number;
  avgSalary: string;
  demandTrend: string;
  topMissingSkills: string[];
  keyStrengths: string[];
  description: string;
}

export interface RoadmapCheckpoint {
  id: string;
  skill: string;
  title: string;
  resourceName: string;
  resourceType: 'Course' | 'Tutorial' | 'Documentation' | 'Project' | 'Practice' | 'Certification';
  estimatedHours: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  completed: boolean;
  url: string;
  description: string;
  keyTopics: string[];
}

export interface RoadmapPhase {
  phaseNumber: number;
  title: string;
  subtitle: string;
  durationWeeks: number;
  objective: string;
  checkpoints: RoadmapCheckpoint[];
}

export interface LearningResource {
  id: string;
  name: string;
  skill: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  type: 'Course' | 'Tutorial' | 'Documentation' | 'Project' | 'Practice' | 'Certification';
  provider: string;
  rating: number;
  description: string;
  link: string;
  isFree: boolean;
  enrolled?: boolean;
  completed?: boolean;
}

export interface ResumeImprovementSuggestion {
  id: string;
  category: 'ATS' | 'Skills' | 'Experience' | 'Projects' | 'Education' | 'Keywords';
  priority: 'critical' | 'high' | 'medium';
  title: string;
  advice: string;
  beforeExample?: string;
  afterExample?: string;
}

export interface ResumeImprovementReport {
  overallScore: number;
  atsScore: number;
  categoryScores: {
    ats: number;
    skills: number;
    experience: number;
    projects: number;
    education: number;
    keywords: number;
  };
  suggestions: ResumeImprovementSuggestion[];
  missingKeywords: string[];
  strongKeywordsFound: string[];
  summaryFeedback: string;
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  missingSkillTargeted: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
  description: string;
  skillsDeveloped: string[];
  architectureSteps: string[];
  keyFeatures: string[];
  githubGuideUrl?: string;
  inProgress?: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
  xpReward: number;
}

export interface GamificationState {
  level: number;
  levelName: string;
  xp: number;
  nextLevelXp: number;
  streakDays: number;
  achievements: AchievementBadge[];
}

export interface AssistantMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedPrompts?: string[];
  source?: 'ai' | 'demo';
}

export interface TenPointAgentAnalysis {
  candidateProfile: {
    name: string;
    education: string;
    experience: string;
    skills: string[];
    certifications: string;
    projects: string;
    internships: string;
  };
  technicalSkillAnalysis: {
    strongSkills: string[];
    intermediateSkills: string[];
    weakSkills: string[];
    missingSkills: string[];
  };
  resumeScore: number;
  categoryScores: {
    technicalSkills: number;
    education: number;
    projects: number;
    experience: number;
    certifications: number;
    resumeQuality: number;
    overallJobReadiness: number;
  };
  strengths: string[];
  weaknesses: string[];
  skillGapAnalysis: {
    skill: string;
    status: string;
    gapDetail: string;
  }[];
  personalizedRecommendations: string[];
  learningRoadmap: {
    skill: string;
    priority: 'High' | 'Medium' | 'Low';
    whyNeeded: string;
    suggestedLearningArea: string;
  }[];
  finalAssessment: string;
  formattedMarkdown: string;
}

export interface SkillGapAnalysisResult {
  jobReadinessScore: number;
  targetRole: JobRole;
  analyzedAt: string;
  totalSkillsCompared: number;
  strongSkills: SkillItem[];
  partialSkills: SkillItem[];
  missingSkills: SkillItem[];
  careerMatches: CareerMatchItem[];
  roadmap: RoadmapPhase[];
  resumeReport: ResumeImprovementReport;
  projectRecommendations: ProjectRecommendation[];
  agentAnalysis?: TenPointAgentAnalysis;
}

