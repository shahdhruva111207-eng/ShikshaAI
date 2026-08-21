import React from 'react';
import { Language } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { Users, GraduationCap, Sparkles, ClockCheck, MapPin } from 'lucide-react';

interface ImpactSectionProps {
  language: Language;
}

export const ImpactSection: React.FC<ImpactSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  const stats = [
    {
      id: 1,
      number: '10K+',
      label: t.statStudents,
      sublabel: 'Across 12 Gujarat Districts',
      icon: GraduationCap,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50 border-indigo-100'
    },
    {
      id: 2,
      number: '500+',
      label: t.statTeachers,
      sublabel: 'Saving 8+ Hrs Weekly',
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-50 border-purple-100'
    },
    {
      id: 3,
      number: '25K+',
      label: t.statRecommendations,
      sublabel: 'Tailored Practice Paths',
      icon: Sparkles,
      color: 'text-amber-600',
      bg: 'bg-amber-50 border-amber-100'
    },
    {
      id: 4,
      number: '95%',
      label: t.statAssessment,
      sublabel: 'Instant Auto-Grading',
      icon: ClockCheck,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50 border-emerald-100'
    }
  ];

  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gujarat Rural Classroom Focus Header */}
        <div className="flex items-center justify-center gap-2 mb-8 text-center">
          <MapPin className="w-4 h-4 text-amber-600" />
          <p className="text-sm sm:text-base font-bold text-slate-800 tracking-tight">
            {t.statGujaratiTag}
          </p>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`p-6 rounded-2xl border ${item.bg} hover:shadow-lg transition-all text-center group`}
              >
                <div className={`w-12 h-12 rounded-xl bg-white mx-auto flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {item.number}
                </h3>
                <p className="mt-1 text-sm font-bold text-slate-800">
                  {item.label}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  {item.sublabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
