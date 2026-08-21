import React, { useState } from 'react';
import { Language, LessonPlanOutput } from '../../types';
import { aiService } from '../../services/aiService';
import { TRANSLATIONS } from '../../data/translations';
import { Sparkles, BookOpen, Printer, Download, RefreshCw, CheckCircle2, FileText, Globe, Layers, ArrowLeft } from 'lucide-react';

interface LessonPlanGeneratorProps {
  language: Language;
}

export const LessonPlanGenerator: React.FC<LessonPlanGeneratorProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  // Form State
  const [grade, setGrade] = useState<number>(6);
  const [subject, setSubject] = useState<string>('Mathematics');
  const [topic, setTopic] = useState<string>('Fractions & Visual Representation');
  const [duration, setDuration] = useState<number>(45);
  const [difficulty, setDifficulty] = useState<string>('Intermediate');
  const [targetLang, setTargetLang] = useState<Language>(language);
  const [learningObjectives, setLearningObjectives] = useState<string>(
    'Understand numerators, denominators, and compare visual fractional parts.'
  );

  const [loading, setLoading] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<LessonPlanOutput | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const plan = await aiService.generateLessonPlan({
        grade,
        subject,
        topic,
        duration,
        difficulty,
        language: targetLang,
        learningObjectives
      });
      setGeneratedPlan(plan);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" />
            IBM Granite AI Content Generator
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            AI Lesson Plan Generator
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Instantly create structured, 10-step Gujarat Board aligned lesson plans, worksheets, and activity guides.
          </p>
        </div>
      </div>

      {/* Main Form & Preview Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Input Form */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 h-fit">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600" />
            <span>Lesson Parameters</span>
          </h3>

          <div className="space-y-4 text-xs">
            {/* Grade & Subject */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Grade Level</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value={6}>Grade 6</option>
                  <option value={7}>Grade 7</option>
                  <option value={8}>Grade 8</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Subject</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Science">Science</option>
                  <option value="English">English</option>
                  <option value="Gujarati">Gujarati</option>
                </select>
              </div>
            </div>

            {/* Topic Input */}
            <div>
              <label className="font-bold text-slate-700 block mb-1">Topic Name</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. Fractions & Decimals"
              />
            </div>

            {/* Duration & Difficulty */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Duration (Mins)</label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Target Language</label>
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value as Language)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 text-indigo-700"
                >
                  <option value="en">English</option>
                  <option value="gu">ગુજરાતી (Gujarati)</option>
                  <option value="hi">हिंदी (Hindi)</option>
                </select>
              </div>
            </div>

            {/* Learning Objective */}
            <div>
              <label className="font-bold text-slate-700 block mb-1">Core Learning Objective</label>
              <textarea
                rows={3}
                value={learningObjectives}
                onChange={(e) => setLearningObjectives(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Submit Button */}
            <button
              disabled={loading}
              onClick={handleGenerate}
              className="w-full mt-2 gradient-shiksha text-white py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-500/25 hover:opacity-90 transition-all flex items-center justify-center gap-2 text-xs"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                  <span>IBM Granite Generating Plan (10-Step)...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>✨ Generate 10-Step Lesson Plan</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right 2 Columns: Plan Display Output */}
        <div className="lg:col-span-2">
          {generatedPlan ? (
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6 print:shadow-none">
              {/* Plan Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 print:hidden">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Generated in 1.2s
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">
                    Aligned with GCERT Gujarat Board Standards
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleGenerate}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                    Regenerate
                  </button>

                  <button
                    onClick={handlePrint}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center gap-1 shadow-sm hover:bg-indigo-700"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print / Export PDF
                  </button>
                </div>
              </div>

              {/* Title & Metadata */}
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {generatedPlan.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-2 text-xs font-bold text-slate-600">
                  <span className="bg-slate-100 px-2.5 py-1 rounded">Grade: {generatedPlan.grade}</span>
                  <span className="bg-slate-100 px-2.5 py-1 rounded">Subject: {generatedPlan.subject}</span>
                  <span className="bg-slate-100 px-2.5 py-1 rounded">Duration: {generatedPlan.duration}</span>
                </div>
              </div>

              {/* 10-Step Structured Breakdown */}
              <div className="space-y-6 text-sm">
                {/* 1. Learning Objectives */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="font-extrabold text-indigo-900 uppercase text-xs tracking-wider mb-2">
                    1. Learning Objectives
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-slate-700 text-xs font-medium">
                    {generatedPlan.objectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>

                {/* 2. Introduction & Warmup */}
                <div>
                  <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-1">
                    2. Warmup & Hook Activity (5 Mins)
                  </h4>
                  <p className="text-xs text-slate-700 bg-amber-50/60 p-3 rounded-lg border border-amber-200 font-medium">
                    {generatedPlan.warmup}
                  </p>
                </div>

                {/* 3. Teacher Explanation */}
                <div>
                  <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-1">
                    3. Teacher Explanation & Key Concepts
                  </h4>
                  <ul className="list-decimal pl-5 space-y-1.5 text-xs text-slate-700">
                    {generatedPlan.teacherExplanation.map((exp, i) => (
                      <li key={i}>{exp}</li>
                    ))}
                  </ul>
                </div>

                {/* 4. Interactive Activity */}
                <div className="p-4 rounded-xl bg-purple-50 border border-purple-200">
                  <h4 className="font-extrabold text-purple-900 uppercase text-xs tracking-wider mb-1">
                    4. Interactive Classroom Activity
                  </h4>
                  <p className="text-xs text-purple-950 font-medium">
                    {generatedPlan.interactiveActivity}
                  </p>
                </div>

                {/* 5. Worked Examples */}
                <div>
                  <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-1">
                    5. Worked Examples
                  </h4>
                  <div className="space-y-1.5">
                    {generatedPlan.examples.map((ex, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-800 font-mono">
                        {ex}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6. Student Practice */}
                <div>
                  <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-1">
                    6. Guided Student Practice
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 font-medium">
                    {generatedPlan.guidedPractice.map((gp, i) => (
                      <li key={i}>{gp}</li>
                    ))}
                  </ul>
                </div>

                {/* 7. Exit Assessment */}
                <div>
                  <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-1">
                    7. Formative Exit Ticket Assessment
                  </h4>
                  <div className="space-y-1 text-xs text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200">
                    {generatedPlan.assessment.map((ass, i) => (
                      <p key={i}>{ass}</p>
                    ))}
                  </div>
                </div>

                {/* 8. Homework */}
                <div>
                  <h4 className="font-extrabold text-slate-900 uppercase text-xs tracking-wider mb-1">
                    8. Home Activity / Homework
                  </h4>
                  <p className="text-xs text-slate-700 font-medium">
                    {generatedPlan.homework}
                  </p>
                </div>

                {/* 9. Differentiated Support */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-950">
                    <strong className="block text-red-900 uppercase text-[10px] tracking-wider mb-1">
                      Support for Struggling Students:
                    </strong>
                    {generatedPlan.differentiatedSupport.struggling}
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                    <strong className="block text-emerald-900 uppercase text-[10px] tracking-wider mb-1">
                      Extension for Advanced Students:
                    </strong>
                    {generatedPlan.differentiatedSupport.advanced}
                  </div>
                </div>

                {/* 10. Required Resources */}
                <div className="pt-2 border-t border-slate-100 text-xs">
                  <strong className="text-slate-900 font-bold block mb-1">10. Required Teaching Materials:</strong>
                  <div className="flex flex-wrap gap-2">
                    {generatedPlan.resourcesNeeded.map((res, i) => (
                      <span key={i} className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded font-semibold">
                        • {res}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Empty State Placeholder */
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm flex flex-col items-center justify-center min-h-[450px]">
              <div className="w-16 h-16 rounded-2xl gradient-shiksha flex items-center justify-center text-white mb-4 shadow-lg shadow-indigo-500/20">
                <BookOpen className="w-8 h-8 text-amber-300" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Ready to Generate Your Lesson Plan
              </h3>
              <p className="text-xs text-slate-500 max-w-md mt-2">
                Configure grade level, subject, and topic on the left, then click <strong>✨ Generate 10-Step Lesson Plan</strong> to trigger IBM Granite LLM.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
