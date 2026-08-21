import React from 'react';
import { Language, UserRole } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { Sparkles, ArrowRight, BookOpen, CheckCircle2, TrendingUp, Users, Brain, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  language: Language;
  onRoleChange: (role: UserRole) => void;
  onOpenArchModal: () => void;
  setActiveTab: (tab: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onRoleChange,
  onOpenArchModal,
  setActiveTab
}) => {
  const t = TRANSLATIONS[language];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-24 bg-gradient-to-b from-indigo-50/50 via-white to-slate-50/50">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-indigo-200/40 via-purple-200/30 to-amber-100/40 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tagline Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-semibold shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>AI-Powered Agentic Learning for Gujarat Schools</span>
            <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
              IBM Granite LLM
            </span>
          </div>
        </div>

        {/* Main Headline & Subheading */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {t.heroHeadline.split('.')[0]}. <br className="hidden sm:inline" />
            <span className="text-gradient">
              {t.heroHeadline.split('.')[1] || 'Powered by AI.'}
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t.heroSubheading}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                onRoleChange('student');
                setActiveTab('student-dash');
              }}
              className="w-full sm:w-auto gradient-shiksha text-white px-8 py-4 rounded-xl text-base font-bold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
            >
              <span>{t.startLearning}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                onRoleChange('teacher');
                setActiveTab('teacher-dash');
              }}
              className="w-full sm:w-auto bg-white text-slate-800 border-2 border-slate-200 hover:border-purple-300 hover:bg-purple-50/50 px-8 py-4 rounded-xl text-base font-bold shadow-sm hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <Users className="w-5 h-5 text-purple-600" />
              <span>{t.teacherDashboard}</span>
            </button>

            <button
              onClick={onOpenArchModal}
              className="w-full sm:w-auto bg-slate-900 text-slate-100 hover:bg-slate-800 px-6 py-4 rounded-xl text-sm font-semibold shadow-sm flex items-center justify-center gap-2"
            >
              <Brain className="w-4 h-4 text-indigo-400" />
              <span>IBM Architecture</span>
            </button>
          </div>
        </div>

        {/* Hero Visual Mockup & Floating AI Insight Cards */}
        <div className="mt-14 relative max-w-5xl mx-auto">
          {/* Main Dashboard Card Preview */}
          <div className="glass-card rounded-2xl p-4 sm:p-6 shadow-2xl shadow-indigo-900/10 border border-slate-200/80 bg-white/90">
            {/* Top Toolbar Mock */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="text-xs font-semibold text-slate-400 ml-2">
                  shiksha.ai/gujarat-classroom-cockpit
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                  Live Classroom Sync
                </span>
              </div>
            </div>

            {/* Dashboard Inner Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              {/* Box 1: Student Learning Path */}
              <div className="bg-gradient-to-br from-indigo-50/80 to-purple-50/50 p-4 rounded-xl border border-indigo-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-indigo-900 uppercase tracking-wide">
                    Personalized Path
                  </span>
                  <span className="text-xs font-bold text-indigo-600">72% Completed</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-indigo-100 text-xs font-medium">
                    <span className="flex items-center gap-1.5 text-slate-800 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Multiplication
                    </span>
                    <span className="text-emerald-600 font-bold">Mastered ✓</span>
                  </div>
                  <div className="flex items-center justify-between bg-indigo-600 text-white p-2.5 rounded-lg text-xs font-semibold shadow-md shadow-indigo-500/20">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
                      Fractions Visual Practice
                    </span>
                    <span className="bg-white/20 px-2 py-0.5 rounded text-[10px]">Active</span>
                  </div>
                  <div className="flex items-center justify-between bg-white/60 p-2.5 rounded-lg border border-slate-200 text-xs text-slate-400">
                    <span>Decimals & Ratios</span>
                    <span>Locked</span>
                  </div>
                </div>
              </div>

              {/* Box 2: Teacher Diagnostic Matrix */}
              <div className="bg-gradient-to-br from-slate-50 to-amber-50/40 p-4 rounded-xl border border-slate-200 md:col-span-2">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-amber-600" />
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Real-time Diagnostic Insights
                    </span>
                  </div>
                  <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">
                    Grade 6 Mathematics
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-white p-3 rounded-lg border border-slate-100">
                    <p className="text-[10px] text-slate-500 uppercase font-semibold">Class Avg Score</p>
                    <p className="text-xl font-black text-slate-900">78% <span className="text-xs text-emerald-600 font-bold">↑ 18%</span></p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-red-100">
                    <p className="text-[10px] text-red-500 uppercase font-semibold">Support Alert</p>
                    <p className="text-xl font-black text-red-600">8 Students <span className="text-xs font-semibold text-slate-500">(Fractions)</span></p>
                  </div>
                </div>

                <div className="bg-indigo-900 text-indigo-100 p-3 rounded-lg text-xs flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-white">IBM Granite Agent:</strong> Recommended 10-minute manipulative visual fraction intervention for Meera Shah & Dev Patel before Friday assessment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating AI Card 1 (Top Left) */}
          <div className="absolute -top-6 -left-4 sm:-left-8 bg-white p-3.5 rounded-xl shadow-xl border border-indigo-100 max-w-xs animate-float hidden sm:block">
            <div className="flex items-start gap-2.5">
              <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider">AI Insight</span>
                <p className="text-xs font-bold text-slate-900 leading-snug mt-0.5">
                  “12 students need additional support in Fractions.”
                </p>
              </div>
            </div>
          </div>

          {/* Floating AI Card 2 (Bottom Right) */}
          <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-white p-3.5 rounded-xl shadow-xl border border-purple-100 max-w-xs animate-float hidden sm:block" style={{ animationDelay: '2s' }}>
            <div className="flex items-start gap-2.5">
              <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-purple-600 uppercase tracking-wider">Teacher Assistant</span>
                <p className="text-xs font-bold text-slate-900 leading-snug mt-0.5">
                  “Lesson plan & Gujarati activity generated in 8 seconds.”
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
