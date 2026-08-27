import React from 'react';
import { 
  Layers, 
  Brain, 
  Code2, 
  Layout, 
  Server, 
  BarChart3, 
  PieChart, 
  Cloud, 
  ShieldCheck, 
  Activity, 
  Sparkles, 
  PenTool, 
  Terminal,
  FileCheck,
  Orbit,
  Rocket,
  Target,
  Trophy,
  Award,
  BookOpen,
  Briefcase
} from 'lucide-react';

/**
 * Returns a polished Lucide icon component corresponding to a job role.
 */
export function getRoleIcon(roleId: string, className = "w-5 h-5") {
  const id = roleId.toLowerCase();
  
  if (id.includes('ai') || id.includes('ml') || id.includes('machine-learning')) {
    return <Brain className={className} />;
  }
  if (id.includes('full-stack') || id.includes('fullstack')) {
    return <Layers className={className} />;
  }
  if (id.includes('frontend') || id.includes('front-end')) {
    return <Layout className={className} />;
  }
  if (id.includes('backend') || id.includes('back-end')) {
    return <Server className={className} />;
  }
  if (id.includes('cloud') || id.includes('devops')) {
    return <Cloud className={className} />;
  }
  if (id.includes('security') || id.includes('cyber')) {
    return <ShieldCheck className={className} />;
  }
  if (id.includes('data-scientist') || id.includes('analytics')) {
    return <BarChart3 className={className} />;
  }
  if (id.includes('data-engineer') || id.includes('database')) {
    return <PieChart className={className} />;
  }
  if (id.includes('sre') || id.includes('reliability')) {
    return <Activity className={className} />;
  }
  if (id.includes('design') || id.includes('ui-ux')) {
    return <PenTool className={className} />;
  }
  if (id.includes('product')) {
    return <Sparkles className={className} />;
  }
  if (id.includes('software')) {
    return <Code2 className={className} />;
  }
  
  return <Terminal className={className} />;
}

/**
 * Returns a polished Lucide icon component for gamification badges.
 */
export function getBadgeIcon(iconName: string, className = "w-6 h-6") {
  const key = iconName.toLowerCase();
  
  if (key.includes('resume') || key.includes('file') || key.includes('doc')) {
    return <FileCheck className={className} />;
  }
  if (key.includes('python') || key.includes('code') || key.includes('terminal') || key.includes('snake')) {
    return <Terminal className={className} />;
  }
  if (key.includes('galaxy') || key.includes('orbit') || key.includes('space') || key.includes('navigator')) {
    return <Orbit className={className} />;
  }
  if (key.includes('project') || key.includes('rocket') || key.includes('builder')) {
    return <Rocket className={className} />;
  }
  if (key.includes('interview') || key.includes('target') || key.includes('ready')) {
    return <Target className={className} />;
  }
  if (key.includes('career') || key.includes('trophy') || key.includes('explorer') || key.includes('award')) {
    return <Trophy className={className} />;
  }
  
  return <Award className={className} />;
}
