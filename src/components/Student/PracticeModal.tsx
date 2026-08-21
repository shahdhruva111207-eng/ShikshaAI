import React, { useState } from 'react';
import { Recommendation, Language, AssessmentQuestion } from '../../types';
import { X, Sparkles, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PracticeModalProps {
  recommendation: Recommendation;
  language: Language;
  onClose: () => void;
  onComplete: (xpGained: number) => void;
}

export const PracticeModal: React.FC<PracticeModalProps> = ({
  recommendation,
  language,
  onClose,
  onComplete
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Sample interactive fraction question
  const question: AssessmentQuestion = {
    id: 'p1',
    question: 'A pizza is divided into 8 equal slices. Dev eats 3 slices. What fraction of the pizza is remaining?',
    questionGu: 'એક રોટલી/પીઝાના ૮ સરખા ભાગ છે. દેવ ૩ ભાગ ખાય છે. હવે કેટલો અપૂર્ણાંક બાકી રહ્યો?',
    type: 'mcq',
    options: ['3/8', '5/8', '8/3', '5/3'],
    optionsGu: ['૩/૮', '૫/૮', '૮/૩', '૫/૩'],
    correctAnswer: 1,
    explanation: 'Total slices = 8. Eaten = 3. Remaining = 8 - 3 = 5 slices. So remaining fraction is 5/8.',
    explanationGu: 'કુલ ભાગ = ૮. ખાધેલા = ૩. બાકી રહેલા = ૫. તેથી બાકી અપૂર્ણાંક = ૫/૮.'
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    setSubmitted(true);

    if (selectedAnswer === question.correctAnswer) {
      try {
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      } catch (e) {
        // fallback
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl gradient-shiksha flex items-center justify-center text-white font-bold shadow-md">
            <Sparkles className="w-5 h-5 text-amber-300 animate-spin" style={{ animationDuration: '5s' }} />
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
              AI Personalized Practice Module
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              {language === 'gu' ? recommendation.titleGu : recommendation.title}
            </h3>
          </div>
        </div>

        {/* Reason card */}
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 mb-6 font-medium">
          💡 <strong>Why this was recommended:</strong> {language === 'gu' ? recommendation.reasonGu : recommendation.reason}
        </div>

        {/* Question content */}
        <div className="mb-6">
          <h4 className="text-base font-bold text-slate-900 mb-4">
            {language === 'gu' ? question.questionGu : question.question}
          </h4>

          {/* Visual Fraction Helper Representation */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 mb-4 flex items-center justify-center gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-8 h-8 rounded bg-red-400 border border-red-500 flex items-center justify-center text-white text-[10px] font-bold">
                Eaten
              </div>
            ))}
            {[4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="w-8 h-8 rounded bg-emerald-500 border border-emerald-600 flex items-center justify-center text-white text-[10px] font-bold">
                Left
              </div>
            ))}
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {((language === 'gu' ? question.optionsGu : question.options) || []).map((opt, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrect = idx === question.correctAnswer;

              let btnStyle = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800';
              if (submitted) {
                if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                else if (isSelected && !isCorrect) btnStyle = 'bg-red-50 border-red-500 text-red-900 font-bold';
              } else if (isSelected) {
                btnStyle = 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold ring-2 ring-indigo-500/20';
              }

              return (
                <button
                  key={idx}
                  disabled={submitted}
                  onClick={() => setSelectedAnswer(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {submitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                  {submitted && isSelected && !isCorrect && <AlertCircle className="w-5 h-5 text-red-500" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Explanation output after submission */}
        {submitted && (
          <div className={`p-4 rounded-xl text-xs mb-6 font-medium ${
            selectedAnswer === question.correctAnswer ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-red-50 text-red-900 border border-red-200'
          }`}>
            <p className="font-bold mb-1">
              {selectedAnswer === question.correctAnswer ? '🎉 Correct Answer! (+50 XP)' : '❌ Incorrect'}
            </p>
            <p>{language === 'gu' ? question.explanationGu : question.explanation}</p>
          </div>
        )}

        {/* Modal Buttons */}
        <div className="flex justify-end gap-3">
          {!submitted ? (
            <button
              disabled={selectedAnswer === null}
              onClick={handleSubmit}
              className="gradient-shiksha text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md hover:opacity-90 transition-all disabled:opacity-50"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={() => {
                onComplete(recommendation.xp);
                onClose();
              }}
              className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md hover:bg-emerald-700 transition-all flex items-center gap-1.5"
            >
              <span>Collect +{recommendation.xp} XP</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
