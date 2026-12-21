import React, { useMemo } from 'react';
import { SkillCategory, User } from '../types';
import { UserAvatar } from './UserAvatar';
import {
  Search,
  Sparkles,
  Zap,
  Star,
  BookOpen,
  ArrowRightLeft,
  GraduationCap,
  Award,
  ChevronRight,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';

interface HeroAndFilterProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: SkillCategory;
  onCategoryChange: (cat: SkillCategory) => void;
  minRating: number;
  onMinRatingChange: (r: number) => void;
  mutualMatchOnly: boolean;
  onToggleMutualMatch: () => void;
  currentUser: User | null;
  totalStudentsCount: number;
  allUsers?: User[];
  onProposeSwap?: (student: User) => void;
  onViewProfile?: (student: User) => void;
}

const CATEGORIES: SkillCategory[] = [
  'All',
  'Computer Science & Tech',
  'Design & Creative',
  'Sciences & Medicine',
  'Business & Finance',
  'Engineering & Robotics',
  'Languages & Humanities',
  'Architecture & CAD',
];

const POPULAR_SKILL_TAGS = [
  'Python',
  'Java',
  'C++',
  'C#',
  'SQL',
  'PHP',
  'HTML & CSS',
  'React',
  'Figma',
  'Spoken English',
  'C Programming',
  'Organic Chemistry',
];

export const HeroAndFilter: React.FC<HeroAndFilterProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  minRating,
  onMinRatingChange,
  mutualMatchOnly,
  onToggleMutualMatch,
  currentUser,
  totalStudentsCount,
  allUsers = [],
  onProposeSwap,
  onViewProfile,
}) => {
  // Compute Top Recommended Person for the active search query
  const bestPersonSuggestion = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || q.length < 2 || !allUsers || allUsers.length === 0) return null;

    // Filter out current user and evaluate match scores
    const candidates = allUsers.filter((u) => u.id !== currentUser?.id);

    let bestUser: User | null = null;
    let highestScore = -1;
    let matchedSkillName = '';

    for (const user of candidates) {
      let score = 0;
      let matchedSkill = '';

      // Check skills offered
      for (const skill of user.skillsOffered) {
        const sName = skill.name.toLowerCase();
        const sDesc = (skill.description || '').toLowerCase();

        if (sName === q) {
          score += 100;
          matchedSkill = skill.name;
        } else if (sName.startsWith(q) || sName.includes(q)) {
          score += 60;
          if (!matchedSkill) matchedSkill = skill.name;
        } else if (sDesc.includes(q)) {
          score += 30;
          if (!matchedSkill) matchedSkill = skill.name;
        }
      }

      // Check field of study or bio
      if (user.fieldOfStudy.toLowerCase().includes(q)) {
        score += 25;
      }
      if (user.bio.toLowerCase().includes(q)) {
        score += 15;
      }

      // Weight by rating and completed swaps
      if (score > 0) {
        score += user.rating * 5;
        score += Math.min(user.reviewsCount, 20);
        if (user.verifiedStudent) score += 5;

        if (score > highestScore) {
          highestScore = score;
          bestUser = user;
          matchedSkillName = matchedSkill || user.skillsOffered[0]?.name || q;
        }
      }
    }

    if (!bestUser) return null;

    return {
      user: bestUser,
      matchedSkill: matchedSkillName,
      query: searchQuery.trim(),
    };
  }, [searchQuery, allUsers, currentUser]);

  return (
    <div id="hero-and-filter-section" className="space-y-6">
      {/* Dynamic Black & Emerald Student Network Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-zinc-950 via-neutral-900 to-black text-white p-6 sm:p-8 border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.12)]">
        {/* Subtle Ambient Emerald Grid Overlay */}
        <div className="absolute inset-0 tech-grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-green-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-xs font-bold text-emerald-400 border border-emerald-500/40 mb-3">
            <Sparkles size={13} className="text-emerald-400" />
            <span>1-for-1 Student Knowledge Barter</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-display text-white leading-tight">
            Exchange Knowledge.{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-green-300 to-teal-200 bg-clip-text text-transparent">
              Master Any Language or Subject.
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed max-w-2xl">
            Trade your programming, engineering, science, or language skills directly with university peers. No money exchanged—pure peer mentorship and academic synergy credits.
          </p>

          {/* Quick Stats Strip */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-5 pt-4 border-t border-zinc-800 text-xs text-zinc-300 font-medium">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981]" />
              <span><strong className="text-emerald-400">{totalStudentsCount}</strong> University Mentors</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={14} className="text-emerald-400" />
              <span><strong className="text-white">500+</strong> Hours Exchanged</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap size={14} className="text-emerald-400" />
              <span><strong className="text-emerald-400">100% Free</strong> Peer Barter</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="p-4 rounded-2xl bg-zinc-950 border border-emerald-500/30 shadow-lg space-y-3.5">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Main Search Input */}
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-400" />
            <input
              id="skill-search-input"
              type="text"
              placeholder="Type any language (e.g. Python, Java, C++, SQL, React) to get instant top mentor match..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-16 py-2.5 text-xs sm:text-sm rounded-xl bg-zinc-900 border border-zinc-800 focus:border-emerald-500 text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Rating Filter */}
          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            <select
              id="rating-filter-select"
              value={minRating}
              onChange={(e) => onMinRatingChange(Number(e.target.value))}
              className="px-3 py-2.5 text-xs sm:text-sm rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 font-medium focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value={0}>All Ratings</option>
              <option value={4.8}>★ 4.8 & Above</option>
              <option value={4.9}>★ 4.9 & Above</option>
            </select>

            {/* Mutual Match Helper Button */}
            {currentUser && (
              <button
                id="mutual-match-toggle-btn"
                type="button"
                onClick={onToggleMutualMatch}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                  mutualMatchOnly
                    ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-sm shadow-emerald-500/30'
                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/40'
                }`}
                title="Show peers who want what you teach, and teach what you want!"
              >
                <ArrowRightLeft size={13} />
                <span>Mutual Matches</span>
              </button>
            )}
          </div>
        </div>

        {/* Quick Search Suggestions Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-thin">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-500 shrink-0 flex items-center gap-1">
            <TrendingUp size={12} />
            Quick Suggest:
          </span>
          {POPULAR_SKILL_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onSearchChange(tag)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all shrink-0 cursor-pointer ${
                searchQuery.toLowerCase() === tag.toLowerCase()
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 hover:border-emerald-500/40'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* SMART DYNAMIC BEST PERSON MATCH WINDOW (Triggered when searching any language/topic) */}
        {bestPersonSuggestion && (
          <div
            id="best-mentor-suggestion-card"
            className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-zinc-900 to-zinc-950 border-2 border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.2)] animate-in fade-in slide-in-from-top-2 duration-300"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3.5">
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className="cursor-pointer shrink-0"
                  onClick={() => onViewProfile && onViewProfile(bestPersonSuggestion.user)}
                >
                  <UserAvatar
                    name={bestPersonSuggestion.user.name}
                    size="lg"
                    verified={bestPersonSuggestion.user.verifiedStudent}
                    className="ring-2 ring-emerald-400 shadow-md"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-emerald-500 text-black shadow-sm flex items-center gap-1">
                      <Award size={11} />
                      #1 Top Mentor for {bestPersonSuggestion.query}
                    </span>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                      <Star size={12} className="fill-amber-400" />
                      <span>{bestPersonSuggestion.user.rating.toFixed(2)}</span>
                      <span className="text-[10px] text-zinc-400">({bestPersonSuggestion.user.reviewsCount} reviews)</span>
                    </div>
                  </div>

                  <div className="flex items-baseline gap-2 mt-0.5">
                    <h4
                      onClick={() => onViewProfile && onViewProfile(bestPersonSuggestion.user)}
                      className="text-sm sm:text-base font-bold text-white hover:text-emerald-400 transition-colors cursor-pointer truncate"
                    >
                      {bestPersonSuggestion.user.name}
                    </h4>
                    <span className="text-xs text-zinc-400 truncate">
                      • {bestPersonSuggestion.user.university}
                    </span>
                  </div>

                  <p className="text-xs text-emerald-300/90 mt-0.5 truncate flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                    <span>Specialized Mastery: <strong>{bestPersonSuggestion.matchedSkill}</strong></span>
                  </p>
                </div>
              </div>

              {/* Action CTAs */}
              <div className="flex items-center gap-2 w-full md:w-auto shrink-0 justify-end">
                {onViewProfile && (
                  <button
                    type="button"
                    onClick={() => onViewProfile(bestPersonSuggestion.user)}
                    className="px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    View Profile
                  </button>
                )}
                {onProposeSwap && (
                  <button
                    id="best-mentor-propose-btn"
                    type="button"
                    onClick={() => onProposeSwap(bestPersonSuggestion.user)}
                    className="flex-1 md:flex-none px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-black font-black text-xs shadow-md shadow-emerald-500/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ArrowRightLeft size={13} />
                    <span>Swap Skills 1-on-1</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Category Pills Slider */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-1 scrollbar-thin">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

