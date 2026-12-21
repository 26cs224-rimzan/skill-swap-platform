import React, { useState } from 'react';
import { User, UploadedContent } from '../types';
import {
  UploadCloud,
  X,
  Sparkles,
  FileCode,
  FileText,
  Video,
  CheckCircle2,
  Coins,
  BookOpen,
  Send,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface UploadContentModalProps {
  currentUser: User;
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (newContent: UploadedContent) => void;
}

const AVAILABLE_LANGUAGES = [
  'Java',
  'Python',
  'C',
  'C++',
  'PHP',
  'SQL',
  'HTML',
  'CSS',
  'JavaScript',
  'C#',
  'TypeScript',
  'Spoken English',
];

const CONTENT_TYPES: Array<'Cheatsheet' | 'Study Notes' | 'Code Guide' | 'Video Tutorial' | 'Exercise Pack'> = [
  'Cheatsheet',
  'Study Notes',
  'Code Guide',
  'Video Tutorial',
  'Exercise Pack',
];

export const UploadContentModal: React.FC<UploadContentModalProps> = ({
  currentUser,
  isOpen,
  onClose,
  onUploadSuccess,
}) => {
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('Python');
  const [contentType, setContentType] = useState<'Cheatsheet' | 'Study Notes' | 'Code Guide' | 'Video Tutorial' | 'Exercise Pack'>('Cheatsheet');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [resourceLink, setResourceLink] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMessage('Please provide a title for your study resource.');
      return;
    }
    if (!summary.trim()) {
      setErrorMessage('Please provide a short summary description.');
      return;
    }
    if (!content.trim() && !codeSnippet.trim()) {
      setErrorMessage('Please include notes, key takeaways, or a code snippet.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    // Simulate rapid publishing
    setTimeout(() => {
      const newUpload: UploadedContent = {
        id: `content-${Date.now()}`,
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorAvatar: currentUser.avatarUrl,
        authorField: currentUser.fieldOfStudy,
        title: title.trim(),
        language,
        category: language === 'Spoken English' ? 'Languages & Humanities' : 'Computer Science & Tech',
        type: contentType,
        summary: summary.trim(),
        content: content.trim() || summary.trim(),
        codeSnippet: codeSnippet.trim() || undefined,
        fileUrl: resourceLink.trim() || undefined,
        downloadsCount: 1,
        createdAt: 'Just now',
        creditsEarned: 1,
      };

      // Confetti burst for earning +1 credit
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#3B82F6', '#10B981', '#6366F1'],
        });
      } catch (err) {
        // ignore if not supported in test
      }

      onUploadSuccess(newUpload);
      setIsSubmitting(false);
      onClose();

      // Reset form
      setTitle('');
      setSummary('');
      setContent('');
      setCodeSnippet('');
      setResourceLink('');
    }, 400);
  };

  return (
    <div
      id="upload-content-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="upload-content-modal-card"
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-150"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <UploadCloud size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Create / Upload Study Resource
                </h2>
                <span className="flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                  <Coins size={12} className="text-amber-500" />
                  +1 Credit Reward
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Share study guides, cheatsheets, or code examples with fellow classmates to instantly earn 1 credit.
              </p>
            </div>
          </div>

          <button
            id="close-upload-modal-btn"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium">
              {errorMessage}
            </div>
          )}

          {/* Title & Language Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Resource Title <span className="text-rose-500">*</span>
              </label>
              <input
                id="upload-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Python List Comprehensions & Slicing Cheatsheet"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Language / Topic <span className="text-rose-500">*</span>
              </label>
              <select
                id="upload-language-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all cursor-pointer"
              >
                {AVAILABLE_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Content Type Pill Selectors */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Resource Category
            </label>
            <div className="flex flex-wrap gap-2">
              {CONTENT_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setContentType(type)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    contentType === type
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-500/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Short Summary Description <span className="text-rose-500">*</span>
            </label>
            <input
              id="upload-summary-input"
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g. Quick formulas, syntax tips, and 5 common bugs to avoid."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              required
            />
          </div>

          {/* Detailed Study Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Study Notes / Guide Content
            </label>
            <textarea
              id="upload-content-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              placeholder="Share bullet points, key rules, exam formulas, or step-by-step walkthrough..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-mono text-xs"
            />
          </div>

          {/* Code Snippet (Optional) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Code Snippet / Example Code (Optional)
            </label>
            <textarea
              id="upload-code-textarea"
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              rows={3}
              placeholder={`# Write code snippet here:\ndef parse_data(items):\n    return [x.upper() for x in items]`}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-950 text-emerald-400 text-xs font-mono focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>

          {/* Optional External URL */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Resource Link / GitHub / Google Drive Doc (Optional)
            </label>
            <input
              id="upload-link-input"
              type="text"
              value={resourceLink}
              onChange={(e) => setResourceLink(e.target.value)}
              placeholder="https://github.com/my-repo or https://drive.google.com/..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>

          {/* Reward Notification Banner */}
          <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-amber-800 dark:text-amber-200 font-medium">
              <Sparkles size={16} className="text-amber-500 shrink-0" />
              <span>
                Publishing this resource awards <strong>+1 credit point</strong> instantly to your wallet.
              </span>
            </div>
            <span className="shrink-0 px-2.5 py-1 rounded-xl bg-amber-500 text-white font-bold text-xs shadow-sm">
              +1 Credit
            </span>
          </div>

          {/* Submit Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              id="submit-upload-resource-btn"
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm font-bold shadow-md shadow-emerald-500/20 hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Send size={16} />
              <span>{isSubmitting ? 'Publishing...' : 'Publish & Earn +1 Credit'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
