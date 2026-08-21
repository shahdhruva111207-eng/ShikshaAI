import React, { useState } from 'react';
import { Language } from '../../types';
import { X, Flame, CheckCircle2, AlertCircle, ArrowRight, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DailyChallengeModalProps {
  language: Language;
  onClose: () => void;
  onComplete: (xp: number) => void;
}

export const DailyChallengeModal: React.FC<DailyChallengeModalProps> = ({
  language,
  onClose,
  onComplete
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const questions = [
    {
      q: 'Which fraction is equivalent to 1/2?',
      qGu: '૧/૨ ને સમકક્ષ અપૂર્ણાંક કયો છે?',
      opts: ['2/4', '3/4', '1/3', '2/5'],
      optsGu: ['૨/૪', '૩/૪', '૧/૩', '૨/૫'],
      ans: 0
    },
    {
      q: 'In 5/9, what is the numerator?',
      qGu: '૫/૯ માં અંશ કયો છે?',
      opts: ['9', '5', '14', '4'],
      optsGu: ['૯', '૫', '૧૪', '૪'],
      ans: 1
    },
    {
      q: 'Which is larger: 3/5 or 1/5?',
      qGu: 'કયો અપૂર્ણાંક મોટો છે: ૩/૫ કે ૧/૫?',
      opts: ['3/5', '1/5', 'Both equal', 'Cannot compare'],
      optsGu: ['૩/૫', '૧/૫', 'બંને સરખા', 'સરખામણી ન થાય'],
      ans: 0
    },
    {
      q: 'Convert 1/4 into a percentage.',
      qGu: '૧/૪ ને ટકાવારીમાં ફેરવો.',
      opts: ['25%', '50%', '75%', '10%'],
      optsGu: ['૨૫%', '૫૦%', '૭૫%', '૧૦%'],
      ans: 0
    },
    {
      q: 'Ramesh ate 2 out of 6 rotlis. What fraction of rotlis did he eat?',
      qGu: 'રમેશે ૬ માંથી ૨ રોટલી ખાધી. તેણે કેટલો અપૂર્ણાંક ખાધો?',
      opts: ['1/3', '1/2', '2/5', '1/6'],
      optsGu: ['૧/૩', '૧/૨', '૨/૫', '૧/૬'],
      ans: 0
    }
  ];

  const handleNext = () => {
    if (selectedOpt === null) return;

    if (selectedOpt === questions[currentIdx].ans) {
      setScore(prev => prev + 1);
    }

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
    } else {
      setIsFinished(true);
      try {
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
      } catch (e) {
        // fallback
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {!isFinished ? (
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-100 text-amber-600 rounded-xl">
                  <Flame className="w-5 h-5 animate-bounce" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    🔥 {language === 'gu' ? 'દૈનિક AI પડકાર' : 'Daily AI Challenge'}
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold">
                    Question {currentIdx + 1} of {questions.length}
                  </p>
                </div>
              </div>
              <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-200">
                +50 XP Reward
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
              <div
                className="h-full gradient-shiksha transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question */}
            <h4 className="text-base font-bold text-slate-900 mb-4">
              {language === 'gu' ? questions[currentIdx].qGu : questions[currentIdx].q}
            </h4>

            {/* Options */}
            <div className="space-y-2.5 mb-6">
              {(language === 'gu' ? questions[currentIdx].optsGu : questions[currentIdx].opts).map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedOpt(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm font-medium transition-all ${
                    selectedOpt === idx
                      ? 'bg-amber-50 border-amber-500 text-amber-950 font-bold ring-2 ring-amber-400/30'
                      : 'bg-white border-slate-200 hover:border-amber-300 text-slate-800'
                  }`}
                >
                  <span>{opt}</span>
                </button>
              ))}
            </div>

            {/* Next Button */}
            <div className="flex justify-end">
              <button
                disabled={selectedOpt === null}
                onClick={handleNext}
                className="gradient-shiksha text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-1.5"
              >
                <span>{currentIdx === questions.length - 1 ? 'Finish Challenge' : 'Next Question'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Completion Screen */
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 mx-auto flex items-center justify-center mb-4 shadow-inner">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              🎉 Challenge Completed!
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              You scored <strong>{score} / {questions.length}</strong> correct answers in today's daily streak challenge.
            </p>

            <div className="my-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
              <span className="text-2xl font-black text-amber-600 block">+50 XP EARNED</span>
              <span className="text-xs font-semibold">Streak maintained: 🔥 7 Days Active!</span>
            </div>

            <button
              onClick={() => {
                onComplete(50);
                onClose();
              }}
              className="w-full gradient-shiksha text-white py-3 rounded-xl text-xs font-bold shadow-md hover:opacity-90 transition-all"
            >
              Collect Rewards & Return to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
