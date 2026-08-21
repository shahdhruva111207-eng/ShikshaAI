import React from 'react';
import { LearningTopic, Language } from '../../types';
import { STUDENT_TOPICS } from '../../data/demoData';
import { CheckCircle2, Sparkles, Lock, ArrowRight, Play } from 'lucide-react';

interface LearningPathTimelineProps {
  language: Language;
  onSelectTopic: (topic: LearningTopic) => void;
}

export const LearningPathTimeline: React.FC<LearningPathTimelineProps> = ({
  language,
  onSelectTopic
}) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <span>🗺️</span>
            <span>{language === 'gu' ? 'તમારો અભ્યાસ માર્ગ' : 'Your Learning Path'}</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Grade 6 Mathematics • Adaptive AI Learning Sequence
          </p>
        </div>
        <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full border border-indigo-100">
          Grade 6 Math Roadmap
        </span>
      </div>

      {/* Visual Journey Nodes */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 space-y-8 my-4">
        {STUDENT_TOPICS.map((topic, index) => {
          const isCompleted = topic.status === 'completed';
          const isCurrent = topic.status === 'current';
          const isLocked = topic.status === 'locked';

          return (
            <div key={topic.id} className="relative group">
              {/* Timeline Bullet Node */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-md transition-all ${
                  isCompleted
                    ? 'bg-emerald-500 text-white ring-4 ring-emerald-100'
                    : isCurrent
                    ? 'gradient-shiksha text-white ring-4 ring-indigo-200 animate-pulse'
                    : 'bg-slate-200 text-slate-400'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : isCurrent ? (
                  <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
              </div>

              {/* Card */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  isCurrent
                    ? 'bg-gradient-to-r from-indigo-50/80 to-purple-50/60 border-indigo-300 shadow-md ring-2 ring-indigo-500/20'
                    : isCompleted
                    ? 'bg-white border-slate-200 hover:border-emerald-300'
                    : 'bg-slate-50 border-slate-200 opacity-60'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-slate-900">
                        {language === 'gu' ? topic.titleGu : topic.title}
                      </h4>
                      {isCurrent && (
                        <span className="bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-2 py-0.5 rounded shadow-sm">
                          Current Focus 🎯
                        </span>
                      )}
                      {isCompleted && (
                        <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2 py-0.5 rounded">
                          Mastered ✓
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {topic.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mt-3 flex items-center gap-3">
                      <div className="w-36 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            isCompleted ? 'bg-emerald-500' : 'gradient-shiksha'
                          }`}
                          style={{ width: `${topic.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-700">
                        {topic.progress}%
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  {!isLocked ? (
                    <button
                      onClick={() => onSelectTopic(topic)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5 shrink-0 ${
                        isCurrent
                          ? 'gradient-shiksha text-white hover:opacity-90 shadow-indigo-500/20'
                          : 'bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{isCompleted ? 'Review Topic' : 'Continue Practice'}</span>
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-lg shrink-0">
                      <Lock className="w-3.5 h-3.5" />
                      Locked
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
