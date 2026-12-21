import React, { useState } from 'react';
import { User } from '../types';
import {
  MessageSquareHeart,
  Send,
  ThumbsUp,
  Star,
  CheckCircle2,
  Bug,
  Lightbulb,
  Sparkles,
  Layers,
  Filter,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FeedbackItem {
  id: string;
  authorName: string;
  authorField: string;
  title: string;
  description: string;
  category: 'Feature Request' | 'Bug Report' | 'New Track' | 'UI/UX';
  upvotes: number;
  hasUpvoted?: boolean;
  status: 'Under Review' | 'In Development' | 'Shipped';
  createdAt: string;
}

interface AppFeedbackPortalProps {
  currentUser: User | null;
  onOpenAuth: () => void;
}

export const AppFeedbackPortal: React.FC<AppFeedbackPortalProps> = ({ currentUser, onOpenAuth }) => {
  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>(() => {
    const saved = localStorage.getItem('skillswap_app_feedback');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 'fb-1',
        authorName: 'Alex Rivera',
        authorField: 'Computer Science',
        title: 'Add Rust and Go Language Tracks with final exam certifications',
        description: 'Systems programming tracks for Rust and Golang would be awesome for backend students.',
        category: 'New Track',
        upvotes: 48,
        status: 'In Development',
        createdAt: '3 days ago',
      },
      {
        id: 'fb-2',
        authorName: 'Priya Sharma',
        authorField: 'Data Science & Bioinformatics',
        title: 'Interactive in-browser Code Sandbox for the Doubt Resolution Box',
        description: 'Allow students and tutors to execute live Python and SQL queries directly during 1-on-1 calls.',
        category: 'Feature Request',
        upvotes: 62,
        status: 'In Development',
        createdAt: '5 days ago',
      },
      {
        id: 'fb-3',
        authorName: 'Elena Rostova',
        authorField: 'Linguistics & Communications',
        title: 'Spoken English Audio Voice Recording Practice tool',
        description: 'Provide pronunciation feedback using audio recording clips for ESL students.',
        category: 'Feature Request',
        upvotes: 35,
        status: 'Under Review',
        createdAt: '1 week ago',
      },
      {
        id: 'fb-4',
        authorName: 'David Kim',
        authorField: 'Biotechnology',
        title: 'Downloadable PDF format for E-Certificates with QR verification',
        description: 'Direct 1-click high-res PDF export with verified watermark and transcript.',
        category: 'UI/UX',
        upvotes: 89,
        status: 'Shipped',
        createdAt: '2 weeks ago',
      },
    ];
  });

  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Feature Request' | 'Bug Report' | 'New Track' | 'UI/UX'>('Feature Request');
  const [newDescription, setNewDescription] = useState('');
  const [appRating, setAppRating] = useState(5);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const saveFeedback = (updated: FeedbackItem[]) => {
    setFeedbackList(updated);
    localStorage.setItem('skillswap_app_feedback', JSON.stringify(updated));
  };

  const handleToggleUpvote = (id: string) => {
    const updated = feedbackList.map((item) => {
      if (item.id === id) {
        const hasUp = item.hasUpvoted;
        return {
          ...item,
          hasUpvoted: !hasUp,
          upvotes: hasUp ? item.upvotes - 1 : item.upvotes + 1,
        };
      }
      return item;
    });
    saveFeedback(updated);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }

    if (!newTitle.trim() || !newDescription.trim()) return;

    const newItem: FeedbackItem = {
      id: `fb-${Date.now()}`,
      authorName: currentUser.name,
      authorField: currentUser.fieldOfStudy || 'Student',
      title: newTitle,
      description: newDescription,
      category: newCategory,
      upvotes: 1,
      hasUpvoted: true,
      status: 'Under Review',
      createdAt: 'Just now',
    };

    saveFeedback([newItem, ...feedbackList]);
    setNewTitle('');
    setNewDescription('');
    setSubmittedSuccess(true);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (e) {}

    setTimeout(() => setSubmittedSuccess(false), 4000);
  };

  const filteredItems = feedbackList.filter(
    (item) => categoryFilter === 'All' || item.category === categoryFilter
  );

  return (
    <div id="app-feedback-portal" className="space-y-8 animate-fadeIn">
      {/* Header Spotlight */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-rose-500/10 via-pink-600/10 to-indigo-600/10 border border-rose-200 dark:border-rose-900/40 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 text-xs font-bold">
              <MessageSquareHeart size={14} className="text-rose-500" />
              <span>Skill Swap Community Voice & App Feedback</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-slate-900 dark:text-white">
              Shape the Future of Peer Learning
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Submit feature ideas, request new language tracks, report platform bugs, and vote on community priorities in our transparent student roadmap.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-white/80 dark:bg-slate-900/80 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shrink-0">
            <div className="text-center px-2">
              <span className="text-[10px] text-slate-400 block uppercase font-bold">Platform Satisfaction</span>
              <div className="flex items-center justify-center gap-1 mt-0.5">
                <Star size={14} className="text-amber-400 fill-amber-400" />
                <span className="text-sm font-black text-slate-900 dark:text-white">4.9 / 5.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Submit Form Left, Public Roadmap Board Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form: Submit Feedback (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Submit Feedback or Request</h3>
              <p className="text-xs text-slate-500">Your ideas directly influence our next release cycle.</p>
            </div>

            {submittedSuccess && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                <span>Thank you! Your feedback has been published to the community board.</span>
              </div>
            )}

            <form onSubmit={handleSubmitFeedback} className="space-y-4 text-xs">
              {/* Category */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Category</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Feature Request', 'Bug Report', 'New Track', 'UI/UX'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewCategory(cat)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                        newCategory === cat
                          ? 'border-rose-600 bg-rose-50 dark:bg-rose-950 text-rose-900 dark:text-rose-200 font-bold'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Feedback Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Add Dark Mode contrast slider or Rust Track"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Detailed Description</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your suggestion or the issue you encountered..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              {/* Star Rating */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Rate Your Skill Swap Experience</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setAppRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        size={20}
                        className={star <= appRating ? 'text-amber-400 fill-amber-400' : 'text-slate-300 dark:text-slate-700'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold shadow-md shadow-rose-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send size={15} />
                <span>Submit to Community Board</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right: Community Feedback & Roadmap Board (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base sm:text-lg font-bold font-serif text-slate-900 dark:text-white">
              Community Ideas & Roadmap
            </h3>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {['All', 'Feature Request', 'New Track', 'Bug Report', 'UI/UX'].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setCategoryFilter(filter)}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    categoryFilter === filter
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredItems.map((item) => {
              let statusStyle = 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
              if (item.status === 'In Development') {
                statusStyle = 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300';
              } else if (item.status === 'Shipped') {
                statusStyle = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
              }

              return (
                <div
                  key={item.id}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-start gap-4"
                >
                  {/* Upvote Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleUpvote(item.id)}
                    className={`flex flex-col items-center justify-center w-12 py-2.5 rounded-2xl border transition-all cursor-pointer shrink-0 ${
                      item.hasUpvoted
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 font-bold'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:border-rose-400'
                    }`}
                  >
                    <ThumbsUp size={16} className={item.hasUpvoted ? 'fill-rose-500' : ''} />
                    <span className="text-xs font-bold mt-1">{item.upvotes}</span>
                  </button>

                  {/* Content */}
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusStyle}`}>
                        {item.status}
                      </span>
                      <span className="text-[11px] text-slate-400">{item.createdAt}</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{item.title}</h4>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.description}</p>

                    <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Posted by {item.authorName}</span>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-medium">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
