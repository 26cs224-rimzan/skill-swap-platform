import React, { useState } from 'react';
import { UploadedContent, User } from '../types';
import {
  FileText,
  FileCode,
  Download,
  Copy,
  Check,
  Search,
  UploadCloud,
  Sparkles,
  ExternalLink,
  BookOpen,
  UserCheck,
} from 'lucide-react';

interface CommunityNotesGalleryProps {
  contentList: UploadedContent[];
  searchQuery: string;
  onOpenUpload: () => void;
  currentUser: User | null;
}

export const CommunityNotesGallery: React.FC<CommunityNotesGalleryProps> = ({
  contentList,
  searchQuery,
  onOpenUpload,
  currentUser,
}) => {
  const [selectedLanguageFilter, setSelectedLanguageFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedContentId, setExpandedContentId] = useState<string | null>(null);

  const languages = ['all', 'Python', 'Java', 'SQL', 'TypeScript', 'JavaScript', 'C++', 'C', 'PHP', 'HTML', 'CSS', 'C#', 'Spoken English'];

  const filteredContent = contentList.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.language.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.authorName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLang =
      selectedLanguageFilter === 'all' ||
      item.language.toLowerCase() === selectedLanguageFilter.toLowerCase();

    return matchesSearch && matchesLang;
  });

  const handleCopyCode = (id: string, snippet?: string) => {
    if (snippet) {
      navigator.clipboard.writeText(snippet);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div id="community-notes-section" className="space-y-6">
      {/* Header & Call-to-action */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-teal-500/10 via-emerald-500/10 to-blue-500/10 border border-teal-200 dark:border-teal-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen size={22} className="text-emerald-600 dark:text-emerald-400" />
              Peer Study Resources & Notes
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              Community Shared
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Student-contributed cheatsheets, formula guides, and code templates. Upload yours to earn 1 credit point!
          </p>
        </div>

        <button
          id="notes-upload-cta-btn"
          type="button"
          onClick={onOpenUpload}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-500/20 hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <UploadCloud size={16} />
          <span>Upload & Earn +1 Credit</span>
        </button>
      </div>

      {/* Language Filter Chips */}
      <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1">
        {languages.map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => setSelectedLanguageFilter(lang)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
              selectedLanguageFilter === lang
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {lang === 'all' ? 'All Languages' : lang}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredContent.map((item) => {
          const isExpanded = expandedContentId === item.id;
          const isAuthor = currentUser?.id === item.authorId;

          return (
            <div
              key={item.id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Author row & language pill */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={item.authorAvatar}
                      alt={item.authorName}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500/30"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        {item.authorName} {isAuthor && '(You)'}
                      </p>
                      <p className="text-[10px] text-slate-400">{item.createdAt}</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {item.language}
                  </span>
                </div>

                {/* Title & Type */}
                <div className="mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {item.type}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
                    {item.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed mb-3">
                  {item.summary}
                </p>

                {/* Code Snippet if present */}
                {item.codeSnippet && (
                  <div className="relative mb-3">
                    <div className="flex items-center justify-between pb-1 text-[10px] font-bold text-slate-400">
                      <span>Code Example:</span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(item.id, item.codeSnippet)}
                        className="flex items-center gap-1 text-slate-400 hover:text-emerald-500 cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check size={11} className="text-emerald-500" />
                            <span className="text-emerald-500">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={11} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-3 rounded-xl bg-slate-950 text-emerald-300 text-[10px] font-mono overflow-x-auto max-h-28 border border-slate-800">
                      <code>{item.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                {/* Full notes expanded */}
                {isExpanded && item.content && (
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 mb-3 whitespace-pre-line font-mono text-[11px] leading-relaxed">
                    {item.content}
                  </div>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedContentId(isExpanded ? null : item.id)
                  }
                  className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  {isExpanded ? 'Hide Details' : 'Read Full Notes'}
                </button>

                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-semibold">
                  <Sparkles size={12} className="text-amber-500" />
                  <span>+1 Credit Earned</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
