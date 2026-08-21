import React from 'react';
import { Language, UserRole } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { Sparkles, Heart, Shield, Lock } from 'lucide-react';

interface FooterProps {
  language: Language;
  onRoleChange: (role: UserRole) => void;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onRoleChange,
  setActiveTab
}) => {
  const t = TRANSLATIONS[language];

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-shiksha flex items-center justify-center text-white font-bold">
                <Sparkles className="w-4 h-4 text-amber-300" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                {t.brandName}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.tagline}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-[11px] font-semibold text-amber-400">
              <Sparkles className="w-3 h-3 text-amber-300" />
              Powered by IBM Granite + IBM Cloud
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setActiveTab('landing')} className="hover:text-white transition-colors">
                  Home & Overview
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('agents')} className="hover:text-white transition-colors">
                  Meet AI Agents
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('action')} className="hover:text-white transition-colors">
                  From Data to Action
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('resources')} className="hover:text-white transition-colors">
                  Resource Library
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: For Classrooms */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Classroom Portals</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => { onRoleChange('student'); setActiveTab('student-dash'); }} className="hover:text-emerald-400 transition-colors">
                  Student Dashboard (Aarav)
                </button>
              </li>
              <li>
                <button onClick={() => { onRoleChange('teacher'); setActiveTab('teacher-dash'); }} className="hover:text-purple-400 transition-colors">
                  Teacher Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => { onRoleChange('teacher'); setActiveTab('lesson-planner'); }} className="hover:text-purple-400 transition-colors">
                  AI Lesson Generator
                </button>
              </li>
              <li>
                <button onClick={() => { onRoleChange('teacher'); setActiveTab('analytics'); }} className="hover:text-purple-400 transition-colors">
                  Classroom Analytics
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Gujarat & Safety */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Gujarat School Privacy</h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Designed specifically for government and rural classrooms across Gujarat with strict role-based privacy protection.
            </p>
            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-[11px] font-semibold text-slate-300 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t.privacyNotice}</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 ShikshaAI • Built for Challenge 20 (AI-Powered Learning Platform)</p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Accessibility</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Gujarat State Board Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
