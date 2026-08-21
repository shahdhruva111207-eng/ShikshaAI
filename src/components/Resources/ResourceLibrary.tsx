import React, { useState } from 'react';
import { Language, ResourceItem } from '../../types';
import { DEMO_RESOURCES } from '../../data/demoData';
import { TRANSLATIONS } from '../../data/translations';
import { Library, Download, Filter, Search, Globe, CheckCircle2, FileText, Video, Play, BookOpen } from 'lucide-react';

interface ResourceLibraryProps {
  language: Language;
  lowDataMode: boolean;
}

export const ResourceLibrary: React.FC<ResourceLibraryProps> = ({ language, lowDataMode }) => {
  const t = TRANSLATIONS[language];

  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [sourceFilter, setSourceFilter] = useState<string>('All');
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  const filteredResources = DEMO_RESOURCES.filter((res) => {
    if (subjectFilter !== 'All' && res.subject !== subjectFilter) return false;
    if (sourceFilter !== 'All' && res.source !== sourceFilter) return false;
    return true;
  });

  const handleDownload = (id: string) => {
    if (!downloadedIds.includes(id)) {
      setDownloadedIds(prev => [...prev, id]);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold mb-2">
            <Library className="w-3.5 h-3.5 text-blue-600" />
            IBM SkillsBuild & OER Discovery
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.resourceLibrary}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Verified educational content optimized for rural Gujarati classrooms and offline low-bandwidth access.
          </p>
        </div>

        {lowDataMode && (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-3 rounded-xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Low Data Mode active: Showing offline pre-cached modules.</span>
          </div>
        )}
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold text-slate-700">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <span>Subject:</span>
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-semibold text-slate-900"
            >
              <option value="All">All Subjects</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Science">Science</option>
              <option value="Digital Skills">Digital Skills</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 font-bold text-slate-700">
            <span>Provider Source:</span>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-semibold text-slate-900"
            >
              <option value="All">All Sources</option>
              <option value="IBM SkillsBuild">IBM SkillsBuild</option>
              <option value="Open Educational Resources (OER)">OER Library</option>
            </select>
          </div>
        </div>

        <span className="text-slate-500 font-semibold">
          Showing {filteredResources.length} curated resources
        </span>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredResources.map((res) => {
          const isDownloaded = downloadedIds.includes(res.id);
          const isIBM = res.source === 'IBM SkillsBuild';

          return (
            <div
              key={res.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header badges */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded border ${
                    isIBM ? 'bg-blue-50 text-blue-800 border-blue-200' : 'bg-purple-50 text-purple-800 border-purple-200'
                  }`}>
                    {res.source}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Grade {res.grade} • {res.duration}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {language === 'gu' ? res.titleGu : res.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {res.description}
                </p>

                {/* File Details */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 font-medium">
                  <span className="bg-slate-100 px-2 py-0.5 rounded font-semibold text-slate-700">
                    Format: {res.type}
                  </span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded font-semibold text-slate-700">
                    Lang: {res.language}
                  </span>
                  <span className="text-slate-400">
                    Size: {res.fileSize}
                  </span>
                </div>
              </div>

              {/* Action */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Preview Course</span>
                </a>

                <button
                  onClick={() => handleDownload(res.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isDownloaded
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
                  }`}
                >
                  {isDownloaded ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Saved Offline ✓</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Offline</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
