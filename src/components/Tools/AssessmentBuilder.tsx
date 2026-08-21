import React, { useState } from 'react';
import { Language, AssessmentQuestion } from '../../types';
import { aiService } from '../../services/aiService';
import { TRANSLATIONS } from '../../data/translations';
import { Sparkles, CheckSquare, RefreshCw, Send, CheckCircle2, Play, AlertCircle, FileCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AssessmentBuilderProps {
  language: Language;
}

export const AssessmentBuilder: React.FC<AssessmentBuilderProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  const [grade, setGrade] = useState<number>(6);
  const [subject, setSubject] = useState<string>('Mathematics');
  const [topic, setTopic] = useState<string>('Fractions & Numerators');
  const [questionCount, setQuestionCount] = useState<number>(4);
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<AssessmentQuestion[] | null>(null);

  // Auto-Grading Simulator state
  const [studentName, setStudentName] = useState('Meera Shah');
  const [simulatingGrading, setSimulatingGrading] = useState(false);
  const [gradingResult, setGradingResult] = useState<any | null>(null);

  const handleGenerateAssessment = async () => {
    setLoading(true);
    setGradingResult(null);
    try {
      const q = await aiService.generateQuiz(subject, grade, topic, questionCount);
      setQuestions(q);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleRunGradingSimulator = async () => {
    setSimulatingGrading(true);
    try {
      const res = await aiService.evaluateAssessment(studentName, {});
      setGradingResult(res);
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      } catch (e) {}
    } catch (e) {
      console.error(e);
    } finally {
      setSimulatingGrading(false);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold mb-2">
            <CheckSquare className="w-3.5 h-3.5 text-purple-600" />
            AI Assessment & Auto-Grading Agent
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Create AI Assessment & Evaluate Feedback
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Generate custom quizzes, assign to class, and run instant AI misconception grading.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Form Controls */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 h-fit space-y-4 text-xs">
          <h3 className="text-base font-bold text-slate-900 mb-2">Assessment Settings</h3>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Grade Level</label>
            <select
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold"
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
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold"
            >
              <option value="Mathematics">Mathematics</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Number of Questions</label>
            <input
              type="number"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold"
            />
          </div>

          <button
            disabled={loading}
            onClick={handleGenerateAssessment}
            className="w-full mt-2 bg-purple-600 hover:bg-purple-700 text-white py-3.5 rounded-xl font-bold shadow-md transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                <span>IBM Granite Generating Quiz...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>✨ Generate Assessment Quiz</span>
              </>
            )}
          </button>
        </div>

        {/* Right 2 Columns: Assessment Preview & Simulator */}
        <div className="lg:col-span-2 space-y-6">
          {questions ? (
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Generated Assessment: {subject} — Grade {grade}
                  </h2>
                  <p className="text-xs text-slate-500 font-semibold mt-0.5">
                    Topic: {topic} • 4 Questions Generated
                  </p>
                </div>

                <button
                  onClick={handleRunGradingSimulator}
                  disabled={simulatingGrading}
                  className="gradient-shiksha text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:opacity-90 transition-all flex items-center gap-1.5"
                >
                  {simulatingGrading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                  <span>Run Auto-Grading Simulator for Meera Shah</span>
                </button>
              </div>

              {/* Questions List */}
              <div className="space-y-4">
                {questions.map((q, idx) => (
                  <div key={q.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold uppercase text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                      Question {idx + 1} ({q.type.toUpperCase()})
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-2">
                      {language === 'gu' ? q.questionGu : q.question}
                    </h4>

                    {q.options && (
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        {(language === 'gu' ? q.optionsGu : q.options)?.map((opt, oIdx) => (
                          <div
                            key={oIdx}
                            className={`p-2.5 rounded-lg border text-xs font-medium ${
                              oIdx === q.correctAnswer
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
                                : 'bg-white border-slate-200 text-slate-700'
                            }`}
                          >
                            <span>{opt}</span>
                            {oIdx === q.correctAnswer && <span className="ml-2 text-emerald-600 font-bold">✓ (Correct)</span>}
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="text-[11px] text-slate-500 mt-2 italic font-medium">
                      💡 <strong>Explanation:</strong> {language === 'gu' ? q.explanationGu : q.explanation}
                    </p>
                  </div>
                ))}
              </div>

              {/* Auto Grading Result Simulator Output */}
              {gradingResult && (
                <div className="p-6 rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <FileCheck className="w-5 h-5 text-emerald-400" />
                      <h3 className="text-base font-bold text-white">
                        AI Automated Grading Evaluation Result
                      </h3>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-400 font-black text-sm px-3 py-1 rounded-full border border-emerald-500/30">
                      Score: {gradingResult.score}%
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <strong className="text-slate-400 uppercase text-[10px] block mb-1">Student Evaluated:</strong>
                      <p className="font-bold text-white text-sm">{gradingResult.studentName}</p>
                    </div>
                    <div>
                      <strong className="text-slate-400 uppercase text-[10px] block mb-1">Identified Misconception:</strong>
                      <p className="font-semibold text-amber-300">{gradingResult.misconception}</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-800 text-xs text-slate-300 font-medium">
                    <strong className="text-emerald-400 block mb-1">AI Teacher Feedback Generated:</strong>
                    <p>“{language === 'gu' ? gradingResult.aiFeedbackGu : gradingResult.aiFeedback}”</p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 mx-auto flex items-center justify-center mb-4 shadow-sm">
                <CheckSquare className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Ready to Generate Quiz & Assessment
              </h3>
              <p className="text-xs text-slate-500 max-w-md mt-2">
                Click <strong>✨ Generate Assessment Quiz</strong> on the left to trigger the AI Assessment Agent and test auto-grading.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
