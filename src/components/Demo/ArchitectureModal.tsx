import React from 'react';
import { X, Cpu, Server, Database, Sparkles, CheckCircle2, ShieldCheck, Layers, Workflow } from 'lucide-react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-md">
            IBM
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
              Challenge 20 Tech Architecture
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              IBM watsonx & Granite Agentic AI Architecture
            </h2>
          </div>
        </div>

        {/* Overview Box */}
        <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 text-xs leading-relaxed mb-6 space-y-2">
          <div className="flex items-center gap-2 text-amber-400 font-bold">
            <Sparkles className="w-4 h-4" />
            <span>How IBM Granite LLM powers ShikshaAI:</span>
          </div>
          <p className="text-slate-300">
            ShikshaAI operates an agentic orchestrator that routes student assessment data and teacher requests to 6 specialized AI agents backed by <strong>IBM Granite LLM</strong> and <strong>IBM Cloud Data Infrastructure</strong>.
          </p>
        </div>

        {/* Architecture Grid Breakdown */}
        <div className="space-y-4 text-xs mb-8">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <div className="p-2 bg-indigo-100 text-indigo-700 rounded-lg shrink-0">
              <Workflow className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">1. Intent Classification & Agent Router</h4>
              <p className="text-slate-600 mt-0.5">
                Classifies input queries into learning path recommendations, 10-step lesson generation, assessment scoring, or Gujarati concept translations.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <div className="p-2 bg-blue-100 text-blue-700 rounded-lg shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">2. IBM Granite LLM Inference Layer</h4>
              <p className="text-slate-600 mt-0.5">
                Executes high-throughput text generation for Gujarati and English lesson plans, worksheets, diagnostic feedback, and student remediation paths.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <div className="p-2 bg-purple-100 text-purple-700 rounded-lg shrink-0">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">3. IBM Cloud & Data Infrastructure</h4>
              <p className="text-slate-600 mt-0.5">
                Securely persists anonymized student mastery metrics, class attendance correlations, and caches IBM SkillsBuild resources for offline availability.
              </p>
            </div>
          </div>
        </div>

        {/* Hackathon Judging Summary Checklist */}
        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs">
          <h4 className="font-bold text-indigo-950 uppercase tracking-wider mb-2">
            🏆 Key Highlights for Hackathon Evaluation:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-indigo-900 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Gujarat-first localization (EN / GU / HI)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Low-bandwidth offline mode for rural schools</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Duolingo-style gamified learning path</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Teacher-first human-in-the-loop safety</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="gradient-shiksha text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md hover:opacity-90 transition-all"
          >
            Got it, Return to Platform
          </button>
        </div>
      </div>
    </div>
  );
};
