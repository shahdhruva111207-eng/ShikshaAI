import React from 'react';
import { Language } from '../../types';
import { DEMO_CLASS_ANALYTICS } from '../../data/demoData';
import { TRANSLATIONS } from '../../data/translations';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { Sparkles, TrendingUp, BarChart3, Award, BookOpen } from 'lucide-react';

interface AnalyticsDashboardProps {
  language: Language;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold mb-2">
            <BarChart3 className="w-3.5 h-3.5 text-emerald-600" />
            Classroom Diagnostics & Diagnostic Analytics
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Student Performance & Learning Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Real-time mastery tracking, trend modeling, and AI diagnostic insights.
          </p>
        </div>
      </div>

      {/* Top 2 Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Line Chart: Performance Over Time */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-600" />
                <span>Class Performance Over Time (Monthly Trend)</span>
              </h3>
              <p className="text-xs text-slate-500">Average score trajectory across 4 key subjects</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DEMO_CLASS_ANALYTICS.monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis domain={[50, 100]} stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '12px', border: 'none' }}
                />
                <Line type="monotone" dataKey="math" stroke="#4F46E5" strokeWidth={3} name="Mathematics" />
                <Line type="monotone" dataKey="science" stroke="#10B981" strokeWidth={3} name="Science" />
                <Line type="monotone" dataKey="english" stroke="#0284C7" strokeWidth={3} name="English" />
                <Line type="monotone" dataKey="gujarati" stroke="#F59E0B" strokeWidth={3} name="Gujarati" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart: Subject Mastery Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>Subject Mastery Comparison</span>
              </h3>
              <p className="text-xs text-slate-500">Overall class score by subject discipline</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEMO_CLASS_ANALYTICS.subjectMastery}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="subject" stroke="#64748b" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '12px', border: 'none' }}
                />
                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                  {DEMO_CLASS_ANALYTICS.subjectMastery.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Skill Mastery Bars + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Skill Mastery Progress Bars */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-purple-600" />
              <span>Skill Mastery Breakdown</span>
            </h3>
            <p className="text-xs text-slate-500">Topic-level competency across Grade 6 curriculum</p>
          </div>

          <div className="space-y-4">
            {DEMO_CLASS_ANALYTICS.skillBars.map((skill, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-800">
                  <span>{skill.skill}</span>
                  <span className={skill.score < 65 ? 'text-red-600' : 'text-emerald-600'}>
                    {skill.score}%
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      skill.score < 65 ? 'bg-red-500' : skill.score < 80 ? 'gradient-shiksha' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${skill.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: AI Insights Side Panel */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-slate-100 p-6 rounded-2xl shadow-xl space-y-6 border border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <h3 className="text-base font-bold text-white">AI Diagnostic Insights</h3>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-[10px] font-extrabold text-emerald-400 uppercase">Impact Metric</span>
              <p className="text-slate-200 font-medium">
                “Students who completed visual practice improved fraction accuracy by <strong className="text-amber-300 font-black">23%</strong> in 2 weeks.”
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-[10px] font-extrabold text-indigo-400 uppercase">Engagement Trend</span>
              <p className="text-slate-200 font-medium">
                “Grade 6 Science engagement is highest during interactive food chain activities and Gujarati visual metaphors.”
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
              <span className="text-[10px] font-extrabold text-amber-400 uppercase">Suggested Teacher Action</span>
              <p className="text-slate-200 font-medium">
                “Schedule 15-minute group manipulative sessions for Fractions before Friday state assessment.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
