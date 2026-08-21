import React from 'react';
import { UserRole, Language } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { Sparkles, Globe, Wifi, WifiOff, BookOpen, User, GraduationCap, LayoutDashboard } from 'lucide-react';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  lowDataMode: boolean;
  onToggleLowData: () => void;
  onOpenAIChat: () => void;
  onOpenArchModal: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  language,
  onLanguageChange,
  lowDataMode,
  onToggleLowData,
  onOpenAIChat,
  onOpenArchModal,
  activeTab,
  setActiveTab
}) => {
  const t = TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-40 glass-nav transition-all duration-300">
      {/* Top Banner Bar for Role & Demo Mode */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 flex flex-wrap items-center justify-between border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <span className="bg-indigo-600/80 text-white px-2 py-0.5 rounded font-semibold text-[10px] tracking-wide uppercase flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
            Hackathon Demo Mode
          </span>
          <span className="hidden md:inline text-slate-400">
            Switch views to evaluate student, teacher & public experiences:
          </span>
        </div>

        <div className="flex items-center space-x-2 my-1 sm:my-0">
          <button
            onClick={() => onRoleChange('public')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              currentRole === 'public'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            {t.publicLanding}
          </button>
          <button
            onClick={() => onRoleChange('student')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all flex items-center gap-1 ${
              currentRole === 'student'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            <GraduationCap className="w-3 h-3" />
            {t.studentView}
          </button>
          <button
            onClick={() => onRoleChange('teacher')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all flex items-center gap-1 ${
              currentRole === 'teacher'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            <User className="w-3 h-3" />
            {t.teacherView}
          </button>
        </div>
      </div>

      {/* Main Nav Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => {
            onRoleChange('public');
            setActiveTab('landing');
          }}
        >
          <div className="w-10 h-10 rounded-xl gradient-shiksha flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" fill="currentColor" opacity="0.3"/>
              <path d="M4 19.5V6.5C4 5.39543 4.89543 4.5 6 4.5H18C19.1046 4.5 20 5.39543 20 6.5V19.5L12 15.5L4 19.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="10" r="2.5" fill="#F59E0B" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-slate-900">
                {t.brandName}
              </span>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-amber-300">
                GUJARAT
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium hidden sm:block">
              {t.smallTagline}
            </p>
          </div>
        </div>

        {/* Dynamic Nav Links depending on Role */}
        <nav className="hidden lg:flex items-center space-x-1">
          {currentRole === 'public' && (
            <>
              <button onClick={() => setActiveTab('landing')} className={`px-3 py-2 text-sm font-medium rounded-lg ${activeTab === 'landing' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}>
                Home
              </button>
              <button onClick={() => setActiveTab('agents')} className={`px-3 py-2 text-sm font-medium rounded-lg ${activeTab === 'agents' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}>
                AI Agents
              </button>
              <button onClick={() => setActiveTab('action')} className={`px-3 py-2 text-sm font-medium rounded-lg ${activeTab === 'action' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}>
                Data to Action
              </button>
              <button onClick={onOpenArchModal} className="px-3 py-2 text-sm font-medium rounded-lg text-indigo-700 hover:bg-indigo-50 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                IBM Architecture
              </button>
            </>
          )}

          {currentRole === 'student' && (
            <>
              <button onClick={() => setActiveTab('student-dash')} className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1.5 ${activeTab === 'student-dash' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600 hover:bg-slate-100'}`}>
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
              <button onClick={() => setActiveTab('student-path')} className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1.5 ${activeTab === 'student-path' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600 hover:bg-slate-100'}`}>
                <BookOpen className="w-4 h-4" />
                Learning Path
              </button>
              <button onClick={() => setActiveTab('resources')} className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1.5 ${activeTab === 'resources' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600 hover:bg-slate-100'}`}>
                Resources
              </button>
            </>
          )}

          {currentRole === 'teacher' && (
            <>
              <button onClick={() => setActiveTab('teacher-dash')} className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1.5 ${activeTab === 'teacher-dash' ? 'text-purple-700 bg-purple-50' : 'text-slate-600 hover:bg-slate-100'}`}>
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
              <button onClick={() => setActiveTab('lesson-planner')} className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1.5 ${activeTab === 'lesson-planner' ? 'text-purple-700 bg-purple-50' : 'text-slate-600 hover:bg-slate-100'}`}>
                Lesson Plans
              </button>
              <button onClick={() => setActiveTab('assessments')} className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1.5 ${activeTab === 'assessments' ? 'text-purple-700 bg-purple-50' : 'text-slate-600 hover:bg-slate-100'}`}>
                Assessments
              </button>
              <button onClick={() => setActiveTab('analytics')} className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1.5 ${activeTab === 'analytics' ? 'text-purple-700 bg-purple-50' : 'text-slate-600 hover:bg-slate-100'}`}>
                Analytics
              </button>
              <button onClick={() => setActiveTab('resources')} className={`px-3 py-2 text-sm font-medium rounded-lg ${activeTab === 'resources' ? 'text-purple-700 bg-purple-50' : 'text-slate-600 hover:bg-slate-100'}`}>
                Resources
              </button>
            </>
          )}
        </nav>

        {/* Right Controls: Low Data Mode, Language, Floating AI Chat */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Low Data Mode Toggle */}
          <button
            onClick={onToggleLowData}
            title="Toggle Low Bandwidth Mode for Rural Classrooms"
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all ${
              lowDataMode
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-sm'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {lowDataMode ? (
              <>
                <WifiOff className="w-3.5 h-3.5 text-emerald-600" />
                <span className="hidden sm:inline">● Low Data Mode</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Normal Data</span>
              </>
            )}
          </button>

          {/* Language Selector */}
          <div className="relative flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
            <Globe className="w-4 h-4 text-slate-500 ml-2 mr-1" />
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-transparent text-xs font-bold text-slate-800 pr-2 py-1 focus:outline-none cursor-pointer"
            >
              <option value="en">English</option>
              <option value="gu">ગુજરાતી</option>
              <option value="hi">हिंदी</option>
            </select>
          </div>

          {/* Ask ShikshaAI Drawer Button */}
          <button
            onClick={onOpenAIChat}
            className="gradient-shiksha text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 hover:opacity-95 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
            <span>{t.askShikshaAI}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
