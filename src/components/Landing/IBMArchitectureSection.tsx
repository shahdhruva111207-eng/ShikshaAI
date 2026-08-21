import React from 'react';
import { Language } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { Cpu, Server, Database, Sparkles, Layers, ShieldCheck, ArrowDown } from 'lucide-react';

interface IBMArchitectureSectionProps {
  language: Language;
}

export const IBMArchitectureSection: React.FC<IBMArchitectureSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  return (
    <section className="py-16 lg:py-24 bg-white border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold border border-blue-200 mb-3">
            <Cpu className="w-3.5 h-3.5 text-blue-600" />
            IBM watsonx & Cloud Integration
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.ibmArchitectureTitle}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            {t.ibmArchitectureSubtitle}
          </p>
        </div>

        {/* Animated Architecture Diagram Grid */}
        <div className="max-w-4xl mx-auto bg-slate-950 text-slate-100 rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-800 relative overflow-hidden">
          {/* Top Badge */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white text-xs">
                IBM
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">ShikshaAI Agentic Orchestrator</h4>
                <p className="text-[11px] text-slate-400">Powered by IBM Granite LLM & IBM Cloud API</p>
              </div>
            </div>
            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Granite 3.0 Ready
            </span>
          </div>

          {/* Pipeline Flow Nodes */}
          <div className="space-y-4 relative">
            {/* Step 1: User Request */}
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-800">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-200">1. User Request (Student / Teacher)</h5>
                  <p className="text-[11px] text-slate-400">Natural language queries, lesson requests, or quiz submissions</p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950 px-2 py-1 rounded">GUI / REST API</span>
            </div>

            <div className="flex justify-center my-1">
              <ArrowDown className="w-4 h-4 text-blue-400 animate-bounce" />
            </div>

            {/* Step 2: ShikshaAI Orchestrator */}
            <div className="bg-slate-900 p-4 rounded-xl border border-blue-900/60 bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-blue-600 text-white shadow-md">
                  <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">2. Intent Detection & Agent Selection Engine</h5>
                  <p className="text-[11px] text-slate-300">Routes intent to 1 of 6 specialized domain agents</p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-blue-300 bg-blue-950 px-2 py-1 rounded border border-blue-800">Agentic Orchestrator</span>
            </div>

            <div className="flex justify-center my-1">
              <ArrowDown className="w-4 h-4 text-blue-400 animate-bounce" />
            </div>

            {/* Step 3: IBM Granite LLM */}
            <div className="bg-gradient-to-r from-blue-900/80 to-purple-900/80 p-5 rounded-xl border border-blue-500/50 shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-white text-blue-900 font-black text-sm shadow">
                  IBM
                </div>
                <div>
                  <h5 className="text-sm font-extrabold text-white">3. IBM Granite LLM (watsonx.ai)</h5>
                  <p className="text-xs text-blue-200">High-speed reasoning, multilingual Gujarati generation & diagnostic inference</p>
                </div>
              </div>
              <span className="text-[11px] font-extrabold text-amber-300 bg-blue-950/90 px-3 py-1 rounded-full border border-amber-400/40 shadow">
                Granite LLM Core
              </span>
            </div>

            <div className="flex justify-center my-1">
              <ArrowDown className="w-4 h-4 text-blue-400 animate-bounce" />
            </div>

            {/* Step 4: IBM Cloud & Data Resources */}
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-slate-800 text-emerald-400 border border-slate-700">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-200">4. IBM Cloud & Educational Data Lake</h5>
                  <p className="text-[11px] text-slate-400">Stores anonymized assessment logs, IBM SkillsBuild content & OER cache</p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-1 rounded border border-emerald-800">IBM Cloud DB</span>
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-8 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Enterprise Privacy & Security Compliant</span>
            </div>
            <p className="italic text-slate-500">
              Designed for offline resilience & high-throughput rural Gujarat deployment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
