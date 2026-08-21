import React, { useState } from 'react';
import { Language, LearningTopic, Recommendation } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { DEMO_RECOMMENDATIONS, DEMO_BADGES } from '../../data/demoData';
import { LearningPathTimeline } from './LearningPathTimeline';
import { PracticeModal } from './PracticeModal';
import { DailyChallengeModal } from './DailyChallengeModal';
import { Sparkles, Flame, Clock, Award, CheckCircle2, ArrowRight, Play } from 'lucide-react';

interface StudentDashboardProps {
  language: Language;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  const [studentXP, setStudentXP] = useState(1250);
  const [streakDays, setStreakDays] = useState(7);
  const [selectedPractice, setSelectedPractice] = useState<Recommendation | null>(null);
  const [showDailyChallenge, setShowDailyChallenge] = useState(false);

  const handleSelectTopicFromTimeline = (topic: LearningTopic) => {
    setSelectedPractice({
      id: topic.id,
      title: topic.title,
      titleGu: topic.titleGu,
      duration: '15 min',
      subject: topic.subject,
      grade: topic.grade,
      difficulty: 'Medium',
      reason: topic.description,
      reasonGu: topic.description,
      xp: 50
    });
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
              Gujarat Grade 6 Student Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {t.studentGreeting}
            </h1>
            <p className="mt-1 text-sm text-emerald-100 font-medium">
              {t.studentSubtitle}
            </p>
          </div>

          {/* Gamified Stats Bar */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white/15 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 text-center min-w-[100px]">
              <span className="text-[10px] uppercase font-bold text-emerald-200 block">Streak</span>
              <span className="text-xl font-black text-amber-300 flex items-center justify-center gap-1">
                <Flame className="w-4 h-4" />
                {streakDays} Days
              </span>
            </div>

            <div className="bg-white/15 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 text-center min-w-[100px]">
              <span className="text-[10px] uppercase font-bold text-emerald-200 block">Total XP</span>
              <span className="text-xl font-black text-white flex items-center justify-center gap-1">
                <Award className="w-4 h-4 text-amber-300" />
                {studentXP}
              </span>
            </div>

            <div className="bg-white/15 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 text-center min-w-[110px]">
              <span className="text-[10px] uppercase font-bold text-emerald-200 block">Weekly Time</span>
              <span className="text-xl font-black text-white flex items-center justify-center gap-1">
                <Clock className="w-4 h-4 text-emerald-300" />
                4.5 hrs
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Learning Path + Recommendations */}
        <div className="lg:col-span-2 space-y-8">
          {/* Visual Timeline Path */}
          <LearningPathTimeline
            language={language}
            onSelectTopic={handleSelectTopicFromTimeline}
          />

          {/* Recommended For You Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  <span>{t.recommendedForYou}</span>
                </h3>
                <p className="text-xs text-slate-500">
                  AI-personalized activities based on your last assessment
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DEMO_RECOMMENDATIONS.map((rec) => (
                <div
                  key={rec.id}
                  className="p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between bg-gradient-to-br from-slate-50 to-white"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded">
                        {rec.subject} • {rec.duration}
                      </span>
                      <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        +{rec.xp} XP
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900">
                      {language === 'gu' ? rec.titleGu : rec.title}
                    </h4>

                    <p className="text-xs text-slate-600 mt-2 p-2.5 rounded-lg bg-indigo-50/50 border border-indigo-100 font-medium">
                      💡 <strong>Reason:</strong> {language === 'gu' ? rec.reasonGu : rec.reason}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedPractice(rec)}
                    className="mt-4 w-full py-2.5 px-4 rounded-xl gradient-shiksha text-white text-xs font-bold shadow-sm hover:opacity-90 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Start Practice →</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Daily AI Challenge + Gamification Badges */}
        <div className="space-y-6">
          {/* Daily AI Challenge Card */}
          <div className="gradient-shiksha text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <span className="bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-2.5 py-0.5 rounded shadow">
                DAILY SPECIAL
              </span>
              <span className="text-xs font-bold text-amber-300">
                +50 XP Reward
              </span>
            </div>

            <h3 className="text-xl font-black flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400 animate-bounce" />
              <span>{t.dailyChallenge}</span>
            </h3>

            <p className="text-xs text-indigo-100 mt-2 leading-relaxed">
              Solve 5 quick AI-generated math & science questions to maintain your 7-day learning streak!
            </p>

            <button
              onClick={() => setShowDailyChallenge(true)}
              className="mt-5 w-full bg-white text-indigo-950 hover:bg-amber-300 font-bold py-3 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Solve Challenge Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Gamification Badges */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center justify-between">
              <span>🏆 Learning Badges</span>
              <span className="text-xs text-indigo-600 font-semibold">3 / 5 Unlocked</span>
            </h3>

            <div className="space-y-3">
              {DEMO_BADGES.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${
                    badge.unlocked
                      ? 'bg-amber-50/50 border-amber-200'
                      : 'bg-slate-50 border-slate-200 opacity-50'
                  }`}
                >
                  <div className="text-2xl shrink-0 p-2 bg-white rounded-xl shadow-sm border border-slate-100">
                    {badge.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span>{language === 'gu' ? badge.titleGu : badge.title}</span>
                      {badge.unlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      {badge.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedPractice && (
        <PracticeModal
          recommendation={selectedPractice}
          language={language}
          onClose={() => setSelectedPractice(null)}
          onComplete={(xpGained) => setStudentXP(prev => prev + xpGained)}
        />
      )}

      {showDailyChallenge && (
        <DailyChallengeModal
          language={language}
          onClose={() => setShowDailyChallenge(false)}
          onComplete={(xpGained) => {
            setStudentXP(prev => prev + xpGained);
            setStreakDays(prev => prev + 1);
          }}
        />
      )}
    </div>
  );
};
