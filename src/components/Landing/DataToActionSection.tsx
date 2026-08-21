import React, { useState } from 'react';
import { Language } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { Sparkles, ArrowRight, CheckCircle2, TrendingUp, Cpu, Users, GraduationCap, FileCheck } from 'lucide-react';

interface DataToActionSectionProps {
  language: Language;
}

export const DataToActionSection: React.FC<DataToActionSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      step: 1,
      title: 'Student Assessment Data',
      titleGu: 'વિદ્યાર્થી કસોટી ડેટા',
      desc: 'Meera completes Grade 6 Math quiz. Evaluated score: 54%.',
      icon: FileCheck,
      color: 'bg-blue-500',
      badge: 'Step 1: Input Data'
    },
    {
      step: 2,
      title: 'AI Detects Learning Gap',
      titleGu: 'AI ભૂલ ઓળખે છે',
      desc: 'Assessment Agent identifies fraction denominator vs numerator confusion.',
      icon: Cpu,
      color: 'bg-purple-500',
      badge: 'Step 2: Diagnosis'
    },
    {
      step: 3,
      title: 'Granite Analyzes Context',
      titleGu: 'IBM ગ્રેનાઇટ વિશ્લેષણ',
      desc: 'IBM Granite LLM maps mistake against Gujarat board Grade 6 curriculum.',
      icon: Sparkles,
      color: 'bg-indigo-600',
      badge: 'Step 3: Reasoning'
    },
    {
      step: 4,
      title: 'Personalized Recommendation',
      titleGu: 'વ્યક્તિગત ભલામણ',
      desc: 'Generates visual paper-folding manipulative exercise & Gujarati guide.',
      icon: TrendingUp,
      color: 'bg-amber-500',
      badge: 'Step 4: Adaptation'
    },
    {
      step: 5,
      title: 'Teacher Receives Insight',
      titleGu: 'શિક્ષક માટે વિગતો',
      desc: 'Teacher dashboard receives ⚠️ Priority Alert: "10-min Meera intervention needed".',
      icon: Users,
      color: 'bg-purple-600',
      badge: 'Step 5: Teacher Action'
    },
    {
      step: 6,
      title: 'Student Gets Practice',
      titleGu: 'મહાવરો પૂરો કર્યો',
      desc: 'Meera practices 15-min visual fraction module on student dashboard.',
      icon: GraduationCap,
      color: 'bg-emerald-500',
      badge: 'Step 6: Practice'
    },
    {
      step: 7,
      title: 'Learning Improves (+23%)',
      titleGu: 'પ્રગતિમાં વધારો (+૨૩%)',
      desc: 'Re-assessment score jumps from 54% to 82%! Mastered topic.',
      icon: CheckCircle2,
      color: 'bg-emerald-600',
      badge: 'Step 7: Mastery'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-extrabold border border-indigo-500/30 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
            The Intelligence Loop
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            {t.fromDataToAction}
          </h2>
          <p className="mt-3 text-base text-slate-300">
            {t.dataToActionSubtitle}
          </p>
        </div>

        {/* Interactive Horizontal Pipeline Tracker */}
        <div className="hidden lg:grid grid-cols-7 gap-2 mb-12 relative">
          {/* Connector Line */}
          <div className="absolute top-6 left-8 right-8 h-1 bg-slate-800 -z-10" />

          {steps.map((item) => {
            const Icon = item.icon;
            const isActive = activeStep === item.step;
            const isPast = activeStep > item.step;
            return (
              <div
                key={item.step}
                onClick={() => setActiveStep(item.step)}
                className={`cursor-pointer text-center group transition-all ${
                  isActive ? 'scale-105' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl mx-auto flex items-center justify-center font-bold text-white shadow-lg transition-all ${
                    isActive
                      ? `${item.color} ring-4 ring-indigo-400/30 scale-110`
                      : isPast
                      ? 'bg-emerald-600'
                      : 'bg-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <p className="mt-3 text-xs font-bold text-slate-200 line-clamp-1">
                  {language === 'gu' ? item.titleGu : item.title}
                </p>
                <span className={`text-[10px] font-semibold block mt-0.5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`}>
                  Step {item.step}
                </span>
              </div>
            );
          })}
        </div>

        {/* Active Step Detail Card Display */}
        <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-2xl backdrop-blur-md">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl ${steps[activeStep - 1].color} flex items-center justify-center text-white shadow-xl shrink-0`}>
                {React.createElement(steps[activeStep - 1].icon, { className: 'w-8 h-8' })}
              </div>
              <div>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider bg-indigo-950/60 border border-indigo-800 px-2.5 py-0.5 rounded">
                  {steps[activeStep - 1].badge}
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {language === 'gu' ? steps[activeStep - 1].titleGu : steps[activeStep - 1].title}
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {steps[activeStep - 1].desc}
                </p>
              </div>
            </div>

            {/* Stepper Nav Buttons */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                disabled={activeStep === 1}
                onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
                className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-xs font-bold transition-all text-white"
              >
                ← Previous
              </button>

              <button
                disabled={activeStep === 7}
                onClick={() => setActiveStep(prev => Math.min(7, prev + 1))}
                className="gradient-shiksha px-5 py-2 rounded-xl text-xs font-bold text-white shadow-md flex items-center gap-1.5 hover:opacity-90 transition-all disabled:opacity-40"
              >
                <span>Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
