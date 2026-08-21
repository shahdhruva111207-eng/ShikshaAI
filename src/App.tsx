import React, { useState } from 'react';
import { UserRole, Language } from './types';
import { Navbar } from './components/Shell/Navbar';
import { HeroSection } from './components/Landing/HeroSection';
import { ImpactSection } from './components/Landing/ImpactSection';
import { AIAgentsSection } from './components/Landing/AIAgentsSection';
import { DataToActionSection } from './components/Landing/DataToActionSection';
import { IBMArchitectureSection } from './components/Landing/IBMArchitectureSection';
import { Footer } from './components/Landing/Footer';

import { StudentDashboard } from './components/Student/StudentDashboard';
import { TeacherDashboard } from './components/Teacher/TeacherDashboard';
import { LessonPlanGenerator } from './components/Tools/LessonPlanGenerator';
import { AssessmentBuilder } from './components/Tools/AssessmentBuilder';
import { AnalyticsDashboard } from './components/Analytics/AnalyticsDashboard';
import { ResourceLibrary } from './components/Resources/ResourceLibrary';

import { AIChatDrawer } from './components/AIChat/AIChatDrawer';
import { ArchitectureModal } from './components/Demo/ArchitectureModal';

export function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('public');
  const [language, setLanguage] = useState<Language>('en');
  const [lowDataMode, setLowDataMode] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('landing');

  const [isAIChatOpen, setIsAIChatOpen] = useState<boolean>(false);
  const [isArchModalOpen, setIsArchModalOpen] = useState<boolean>(false);

  const handleRoleChange = (newRole: UserRole) => {
    setCurrentRole(newRole);
    if (newRole === 'public') setActiveTab('landing');
    else if (newRole === 'student') setActiveTab('student-dash');
    else if (newRole === 'teacher') setActiveTab('teacher-dash');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Global Navigation Header */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        language={language}
        onLanguageChange={setLanguage}
        lowDataMode={lowDataMode}
        onToggleLowData={() => setLowDataMode(prev => !prev)}
        onOpenAIChat={() => setIsAIChatOpen(true)}
        onOpenArchModal={() => setIsArchModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Body Area */}
      <main className="flex-1">
        {/* PUBLIC LANDING PAGE */}
        {currentRole === 'public' && (
          <>
            {activeTab === 'landing' && (
              <>
                <HeroSection
                  language={language}
                  onRoleChange={handleRoleChange}
                  onOpenArchModal={() => setIsArchModalOpen(true)}
                  setActiveTab={setActiveTab}
                />
                <ImpactSection language={language} />
                <AIAgentsSection
                  language={language}
                  onRoleChange={handleRoleChange}
                  setActiveTab={setActiveTab}
                />
                <DataToActionSection language={language} />
                <IBMArchitectureSection language={language} />
              </>
            )}

            {activeTab === 'agents' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <AIAgentsSection
                  language={language}
                  onRoleChange={handleRoleChange}
                  setActiveTab={setActiveTab}
                />
              </div>
            )}

            {activeTab === 'action' && (
              <DataToActionSection language={language} />
            )}
          </>
        )}

        {/* STUDENT PORTAL */}
        {currentRole === 'student' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            {(activeTab === 'student-dash' || activeTab === 'student-path') && (
              <StudentDashboard language={language} />
            )}
            {activeTab === 'resources' && (
              <ResourceLibrary language={language} lowDataMode={lowDataMode} />
            )}
          </div>
        )}

        {/* TEACHER PORTAL */}
        {currentRole === 'teacher' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            {activeTab === 'teacher-dash' && (
              <TeacherDashboard
                language={language}
                setActiveTab={setActiveTab}
                onOpenAIChat={() => setIsAIChatOpen(true)}
              />
            )}
            {activeTab === 'lesson-planner' && (
              <LessonPlanGenerator language={language} />
            )}
            {activeTab === 'assessments' && (
              <AssessmentBuilder language={language} />
            )}
            {activeTab === 'analytics' && (
              <AnalyticsDashboard language={language} />
            )}
            {activeTab === 'resources' && (
              <ResourceLibrary language={language} lowDataMode={lowDataMode} />
            )}
          </div>
        )}
      </main>

      {/* Global Footer */}
      <Footer
        language={language}
        onRoleChange={handleRoleChange}
        setActiveTab={setActiveTab}
      />

      {/* Persistent AI Chat Assistant Drawer */}
      <AIChatDrawer
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        language={language}
        onNavigateTab={(tab) => {
          if (tab === 'teacher-dash' || tab === 'lesson-planner' || tab === 'analytics') {
            setCurrentRole('teacher');
          } else if (tab === 'student-dash') {
            setCurrentRole('student');
          }
          setActiveTab(tab);
        }}
      />

      {/* IBM AI Architecture Modal */}
      <ArchitectureModal
        isOpen={isArchModalOpen}
        onClose={() => setIsArchModalOpen(false)}
      />
    </div>
  );
}

export default App;
