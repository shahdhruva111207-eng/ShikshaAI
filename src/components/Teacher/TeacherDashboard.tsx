import React, { useState } from 'react';
import { Language, Student } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { StrugglingStudentsTable } from './StrugglingStudentsTable';
import { InterventionModal } from './InterventionModal';
import { Sparkles, Users, Award, AlertTriangle, FileText, CheckSquare, ArrowRight, BookOpenCheck, BarChart3, Bot } from 'lucide-react';

interface TeacherDashboardProps {
  language: Language;
  setActiveTab: (tab: string) => void;
  onOpenAIChat: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  language,
  setActiveTab,
  onOpenAIChat
}) => {
  const t = TRANSLATIONS[language];
  const [selectedInterventionStudent, setSelectedInterventionStudent] = useState<Student | null>(null);

  const scrollToRiskTable = () => {
    const el = document.getElementById('risk-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Top Welcome Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
              Intelligent Teacher Cockpit • Gujarat State Board
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {t.teacherGreeting}
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              {t.teacherSubtitle}
            </p>
          </div>

          {/* Action Shortcuts */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab('lesson-planner')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>{t.generateLessonPlanBtn}</span>
            </button>

            <button
              onClick={() => setActiveTab('assessments')}
              className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
            >
              <CheckSquare className="w-4 h-4" />
              <span>{t.generateQuizBtn}</span>
            </button>

            <button
              onClick={onOpenAIChat}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <Bot className="w-4 h-4" />
              <span>{t.askShikshaAI}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ⚠️ AI PRIORITY ALERT BANNER (Visually Prominent) */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-2xl p-4 sm:p-6 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-pulse-glow">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shrink-0 shadow-inner">
            <AlertTriangle className="w-7 h-7 text-amber-100" />
          </div>
          <div>
            <span className="bg-white/20 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wider">
              URGENT CLASSROOM GAP DETECTED
            </span>
            <h3 className="text-xl font-black mt-0.5">
              {t.aiPriorityAlert}
            </h3>
            <p className="text-xs text-amber-100 mt-1">
              Assessment Agent found that 38% of Grade 6 confused numerator vs denominator values during test.
            </p>
          </div>
        </div>

        <button
          onClick={scrollToRiskTable}
          className="bg-white text-slate-900 hover:bg-slate-100 px-5 py-3 rounded-xl text-xs font-extrabold shadow-lg transition-all flex items-center gap-1.5 shrink-0"
        >
          <span>{t.viewStudents}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase font-bold">Total Students</span>
            <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">42</p>
          <span className="text-[10px] text-slate-500">Grade 6 Math & Science</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase font-bold">Avg Class Score</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">76%</p>
          <span className="text-[10px] text-emerald-600 font-bold">↑ 18% this month</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-red-200 bg-red-50/30 shadow-xs">
          <div className="flex items-center justify-between text-red-500 mb-1">
            <span className="text-[10px] uppercase font-bold">Needs Support</span>
            <AlertTriangle className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-2xl font-black text-red-600">8</p>
          <span className="text-[10px] text-red-700 font-semibold">Fractions & Decimals</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase font-bold">Pending Tests</span>
            <FileText className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">3</p>
          <span className="text-[10px] text-slate-500">To be auto-graded</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase font-bold">AI Recs Ready</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-900">14</p>
          <span className="text-[10px] text-indigo-600 font-bold">Targeted practice paths</span>
        </div>
      </div>

      {/* Struggling Students Risk Roster */}
      <StrugglingStudentsTable
        language={language}
        onSelectIntervention={(student) => setSelectedInterventionStudent(student)}
      />

      {/* Modal */}
      {selectedInterventionStudent && (
        <InterventionModal
          student={selectedInterventionStudent}
          language={language}
          onClose={() => setSelectedInterventionStudent(null)}
          onAssigned={() => {}}
        />
      )}
    </div>
  );
};
