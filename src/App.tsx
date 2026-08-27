/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import { HomePage } from './pages/HomePage';
import { ResumeUploadPage } from './pages/ResumeUploadPage';
import { SkillGapPage } from './pages/SkillGapPage';
import { CareerMatchPage } from './pages/CareerMatchPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { DashboardPage } from './pages/DashboardPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ResumeImprovePage } from './pages/ResumeImprovePage';
import { SettingsPage } from './pages/SettingsPage';
import { FloatingAssistantModal } from './components/assistant/FloatingAssistantModal';

function MainAppContent() {
  const [currentTab, setCurrentTab] = useState<string>('home');

  const handleNavigate = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050508] text-slate-100 flex flex-col selection:bg-blue-500 selection:text-white atmospheric-canvas relative overflow-x-hidden">
      {/* Atmospheric Ambient Glowing Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="ambient-orb-top" />
        <div className="ambient-orb-bottom" />
      </div>

      {/* Top Navigation Bar (Desktop & Tablet) */}
      <div className="relative z-40">
        <Navbar currentTab={currentTab} onSelectTab={handleNavigate} />
      </div>

      {/* Main Interactive Stage */}
      <main className="flex-1 w-full relative z-10 pb-20 sm:pb-12">
        {currentTab === 'home' && (
          <HomePage onNavigate={handleNavigate} />
        )}

        {currentTab === 'analyze' && (
          <ResumeUploadPage onAnalysisFinished={() => handleNavigate('skill-gap')} />
        )}

        {currentTab === 'skill-gap' && (
          <SkillGapPage onNavigateToRoadmap={() => handleNavigate('roadmap')} />
        )}

        {currentTab === 'career-match' && (
          <CareerMatchPage onNavigateToRoadmap={() => handleNavigate('roadmap')} />
        )}

        {currentTab === 'roadmap' && (
          <RoadmapPage />
        )}

        {currentTab === 'dashboard' && (
          <DashboardPage onNavigate={handleNavigate} />
        )}

        {currentTab === 'resources' && (
          <ResourcesPage />
        )}

        {currentTab === 'resume-improve' && (
          <ResumeImprovePage />
        )}

        {currentTab === 'settings' && (
          <SettingsPage />
        )}
      </main>

      {/* Mobile Sticky Bottom Navigation (Mobile < 640px) */}
      <BottomNav currentTab={currentTab} onSelectTab={handleNavigate} />

      {/* Persistent Floating 3D AI Assistant */}
      <div className="relative z-50">
        <FloatingAssistantModal />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

