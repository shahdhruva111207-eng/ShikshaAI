import React, { useState } from 'react';
import { Language, AIAgent, UserRole } from '../../types';
import { DEMO_AGENTS } from '../../data/demoData';
import { TRANSLATIONS } from '../../data/translations';
import { Sparkles, ArrowRight, X, Bot, CheckCircle2, BookOpenCheck, BarChart3, Library, Play } from 'lucide-react';

interface AIAgentsSectionProps {
  language: Language;
  onRoleChange: (role: UserRole) => void;
  setActiveTab: (tab: string) => void;
}

export const AIAgentsSection: React.FC<AIAgentsSectionProps> = ({
  language,
  onRoleChange,
  setActiveTab
}) => {
  const t = TRANSLATIONS[language];
  const [selectedAgent, setSelectedAgent] = useState<AIAgent | null>(null);

  const getAgentIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return Sparkles;
      case 'BookOpenCheck': return BookOpenCheck;
      case 'BarChart3': return BarChart3;
      case 'CheckCircle2': return CheckCircle2;
      case 'Bot': return Bot;
      case 'FolderLibrary': return Library;
      default: return Sparkles;
    }
  };

  return (
    <section id="agents-section" className="py-16 lg:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" />
            Agentic AI Orchestration
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.meetAgentsTitle}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Six specialized AI agents working together seamlessly to power personalized learning for students and intelligent copilot tools for teachers.
          </p>
        </div>

        {/* 6 Agent Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DEMO_AGENTS.map((agent) => {
            const Icon = getAgentIcon(agent.icon);
            return (
              <div
                key={agent.id}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Glowing Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${agent.color}`} />

                <div>
                  {/* Icon & Live Indicator */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center text-white shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      Active Agent
                    </div>
                  </div>

                  {/* Title & Role */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {language === 'gu' ? agent.nameGu : agent.name}
                  </h3>
                  <span className="inline-block mt-1 text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded">
                    {agent.role}
                  </span>

                  {/* Description */}
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {language === 'gu' ? agent.descriptionGu : agent.description}
                  </p>

                  {/* Example Insight */}
                  <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs italic text-slate-700 font-medium">
                    {language === 'gu' ? agent.exampleInsightGu : agent.exampleInsight}
                  </div>
                </div>

                {/* Explore Agent Button */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setSelectedAgent(agent)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-800 text-xs font-bold transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <span>{t.exploreAgent}</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Modal Sandbox when an Agent is clicked */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden">
            <button
              onClick={() => setSelectedAgent(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedAgent.color} flex items-center justify-center text-white shadow-md`}>
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {language === 'gu' ? selectedAgent.nameGu : selectedAgent.name}
                </h3>
                <p className="text-xs font-semibold text-indigo-600">
                  IBM Granite Agent Sandbox • {selectedAgent.role}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 mb-6">
              {language === 'gu' ? selectedAgent.descriptionGu : selectedAgent.description}
            </p>

            {/* Agent Capabilities list */}
            <div className="mb-6">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                Agent Core Capabilities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedAgent.capabilities.map((cap, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-indigo-50/60 text-xs font-semibold text-indigo-950">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Example Insight Output */}
            <div className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs mb-6 font-mono">
              <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase font-bold mb-2 pb-2 border-b border-slate-800">
                <span>IBM Granite Agent Live Output</span>
                <span className="text-emerald-400">Status: Operational (Latency 1.2s)</span>
              </div>
              <p className="text-amber-300">
                {language === 'gu' ? selectedAgent.exampleInsightGu : selectedAgent.exampleInsight}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={() => setSelectedAgent(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Close Sandbox
              </button>
              <button
                onClick={() => {
                  setSelectedAgent(null);
                  if (selectedAgent.id === 'agent-2') {
                    onRoleChange('teacher');
                    setActiveTab('lesson-planner');
                  } else if (selectedAgent.id === 'agent-3' || selectedAgent.id === 'agent-4') {
                    onRoleChange('teacher');
                    setActiveTab('analytics');
                  } else if (selectedAgent.id === 'agent-6') {
                    setActiveTab('resources');
                  } else {
                    onRoleChange('student');
                    setActiveTab('student-dash');
                  }
                }}
                className="gradient-shiksha text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5" />
                Launch Agent Tool
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
