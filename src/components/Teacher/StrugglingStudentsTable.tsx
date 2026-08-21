import React, { useState } from 'react';
import { Student, Language } from '../../types';
import { DEMO_STUDENTS } from '../../data/demoData';
import { TRANSLATIONS } from '../../data/translations';
import { TrendingUp, TrendingDown, Minus, Sparkles, Filter, AlertTriangle } from 'lucide-react';

interface StrugglingStudentsTableProps {
  language: Language;
  onSelectIntervention: (student: Student) => void;
}

export const StrugglingStudentsTable: React.FC<StrugglingStudentsTableProps> = ({
  language,
  onSelectIntervention
}) => {
  const t = TRANSLATIONS[language];
  const [riskFilter, setRiskFilter] = useState<string>('all');

  const filteredStudents = DEMO_STUDENTS.filter(s => {
    if (riskFilter === 'all') return true;
    return s.riskLevel === riskFilter;
  });

  return (
    <div id="risk-section" className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span>{t.studentsNeedingSupport}</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            AI risk classification based on assessment performance, attendance & trend vectors
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <Filter className="w-3.5 h-3.5 text-slate-500 ml-2 mr-1" />
          <button
            onClick={() => setRiskFilter('all')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
              riskFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All (6)
          </button>
          <button
            onClick={() => setRiskFilter('Needs Support')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
              riskFilter === 'Needs Support' ? 'bg-red-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Needs Support (2)
          </button>
          <button
            onClick={() => setRiskFilter('Needs Attention')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
              riskFilter === 'Needs Attention' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Needs Attention (2)
          </button>
          <button
            onClick={() => setRiskFilter('On Track')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
              riskFilter === 'On Track' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            On Track (2)
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50/50">
              <th className="py-3 px-4 rounded-l-xl">Student</th>
              <th className="py-3 px-3">Grade</th>
              <th className="py-3 px-3">Score</th>
              <th className="py-3 px-3">Attendance</th>
              <th className="py-3 px-3">Trend</th>
              <th className="py-3 px-3">Risk Level</th>
              <th className="py-3 px-4">AI Diagnostic Recommendation</th>
              <th className="py-3 px-4 text-right rounded-r-xl">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {filteredStudents.map((student) => {
              const isSupport = student.riskLevel === 'Needs Support';
              const isAttention = student.riskLevel === 'Needs Attention';
              const isTrack = student.riskLevel === 'On Track';

              return (
                <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                  {/* Student Info */}
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    <div className="flex items-center gap-3">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-9 h-9 rounded-full object-cover border border-slate-200 shadow-xs"
                      />
                      <div>
                        <span className="block font-bold text-slate-900">{student.name}</span>
                        <span className="text-[10px] text-slate-400 font-normal">Active {student.lastActive}</span>
                      </div>
                    </div>
                  </td>

                  {/* Grade */}
                  <td className="py-3.5 px-3 font-semibold text-slate-700">
                    Grade {student.grade}
                  </td>

                  {/* Score */}
                  <td className="py-3.5 px-3 font-extrabold">
                    <span className={student.overallScore < 60 ? 'text-red-600' : student.overallScore < 75 ? 'text-amber-600' : 'text-emerald-600'}>
                      {student.overallScore}%
                    </span>
                  </td>

                  {/* Attendance */}
                  <td className="py-3.5 px-3 text-slate-600 font-semibold">
                    {student.attendance}%
                  </td>

                  {/* Trend */}
                  <td className="py-3.5 px-3">
                    {student.trend === 'up' && (
                      <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                        <TrendingUp className="w-4 h-4" /> Improving
                      </span>
                    )}
                    {student.trend === 'down' && (
                      <span className="text-red-600 font-bold flex items-center gap-0.5">
                        <TrendingDown className="w-4 h-4" /> Dropping
                      </span>
                    )}
                    {student.trend === 'stable' && (
                      <span className="text-slate-500 font-semibold flex items-center gap-0.5">
                        <Minus className="w-4 h-4" /> Stable
                      </span>
                    )}
                  </td>

                  {/* Risk Level Badge */}
                  <td className="py-3.5 px-3">
                    {isSupport && (
                      <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-red-200">
                        Needs Support
                      </span>
                    )}
                    {isAttention && (
                      <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-200">
                        Needs Attention
                      </span>
                    )}
                    {isTrack && (
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-200">
                        On Track
                      </span>
                    )}
                  </td>

                  {/* AI Recommendation */}
                  <td className="py-3.5 px-4 text-slate-700 max-w-xs font-medium">
                    <p className="line-clamp-2">
                      “{student.aiRecommendation}”
                    </p>
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => onSelectIntervention(student)}
                      className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-700 text-xs font-bold transition-all flex items-center gap-1 ml-auto"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Intervene</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
