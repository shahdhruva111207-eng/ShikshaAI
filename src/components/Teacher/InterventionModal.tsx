import React, { useState } from 'react';
import { Student, Language } from '../../types';
import { X, Sparkles, CheckCircle2, UserCheck, Send } from 'lucide-react';

interface InterventionModalProps {
  student: Student;
  language: Language;
  onClose: () => void;
  onAssigned: () => void;
}

export const InterventionModal: React.FC<InterventionModalProps> = ({
  student,
  language,
  onClose,
  onAssigned
}) => {
  const [selectedAction, setSelectedAction] = useState<string>('visual_manipulative');
  const [assigned, setAssigned] = useState(false);

  const actions = [
    {
      id: 'visual_manipulative',
      title: 'Assign Visual Paper Manipulatives Worksheet',
      desc: 'Tactile paper-folding activity sheet to clarify numerator vs denominator.'
    },
    {
      id: 'peer_buddy',
      title: '10-Minute Peer Buddy Intervention (with Aarav)',
      desc: 'Pair student with high-performing classmate for 1-on-1 practice.'
    },
    {
      id: 'bilingual_video',
      title: 'Send Gujarati Bilingual Interactive Module',
      desc: 'Bilingual audio-visual resource from IBM SkillsBuild toolkit.'
    }
  ];

  const handleAssign = () => {
    setAssigned(true);
    setTimeout(() => {
      onAssigned();
      onClose();
    }, 1500);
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

        {!assigned ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-12 h-12 rounded-xl object-cover border-2 border-indigo-200 shadow-sm"
              />
              <div>
                <span className="text-[10px] font-extrabold text-purple-600 uppercase tracking-wider bg-purple-50 px-2 py-0.5 rounded">
                  AI Remedial Intervention
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  Intervention for {student.name}
                </h3>
                <p className="text-xs text-slate-500 font-semibold">
                  Grade {student.grade} Mathematics • Current Score: {student.overallScore}%
                </p>
              </div>
            </div>

            {/* AI Diagnosis box */}
            <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 text-xs text-purple-950 mb-6 font-medium">
              <div className="flex items-center gap-1.5 font-bold mb-1 text-purple-900">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>AI Diagnostic Recommendation:</span>
              </div>
              <p className="italic">“{student.aiRecommendation}”</p>
            </div>

            {/* Action options */}
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Select Targeted Action to Assign:
            </h4>

            <div className="space-y-3 mb-6">
              {actions.map((act) => (
                <div
                  key={act.id}
                  onClick={() => setSelectedAction(act.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    selectedAction === act.id
                      ? 'bg-purple-50/80 border-purple-500 text-purple-950 ring-2 ring-purple-400/20'
                      : 'bg-white border-slate-200 hover:border-purple-300 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs font-bold">{act.title}</h5>
                    {selectedAction === act.id && <CheckCircle2 className="w-4 h-4 text-purple-600" />}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {act.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Footer buttons */}
            <div className="flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAssign}
                className="gradient-shiksha text-white px-5 py-2 rounded-xl text-xs font-bold shadow-md hover:opacity-90 transition-all flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Confirm & Assign Intervention</span>
              </button>
            </div>
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-4">
              <UserCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Intervention Assigned Successfully!
            </h3>
            <p className="text-xs text-slate-600 mt-2">
              Assigned targeted practice to <strong>{student.name}</strong>. Parent notification SMS dispatched.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
