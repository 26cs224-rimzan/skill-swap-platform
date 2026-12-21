import React, { useState, useMemo } from 'react';
import { CourseTrack, CourseEpisode, User } from '../types';
import { COURSE_TRACKS } from '../data/courseTracks';
import {
  Search,
  BookOpen,
  Play,
  CheckCircle2,
  Lock,
  Sparkles,
  Layers,
  Clock,
  Coins,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Tv,
  Check,
  Code2,
  Terminal,
  Award,
  Flame,
  LayoutList,
  Grid,
} from 'lucide-react';

interface CourseCatalogProps {
  currentUser: User | null;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectEpisode: (
    course: CourseTrack,
    episode: CourseEpisode,
    level: 'beginner' | 'intermediate' | 'advanced'
  ) => void;
  onOpenWallet: () => void;
}

type WidgetOption = 'overview' | 'beginner' | 'intermediate' | 'advanced' | 'challenges';

export const CourseCatalog: React.FC<CourseCatalogProps> = ({
  currentUser,
  searchQuery,
  onSearchChange,
  onSelectEpisode,
  onOpenWallet,
}) => {
  // Store selected option per course widget. Default to 'beginner' or 'overview'
  const [courseWidgetOptions, setCourseWidgetOptions] = useState<Record<string, WidgetOption>>({
    'course-py': 'beginner',
    'course-java': 'beginner',
    'course-ts': 'beginner',
  });

  // Track expanded course IDs (default first 2 are expanded)
  const [expandedCourses, setExpandedCourses] = useState<Record<string, boolean>>({
    'course-py': true,
    'course-java': true,
    'course-ts': false,
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All 12 Tracks' },
    { id: 'web', label: 'Web & Frontend (HTML, CSS, JS, TS)' },
    { id: 'backend', label: 'Backend & Systems (Java, Python, C, C++, C#, PHP)' },
    { id: 'data', label: 'Database & SQL' },
    { id: 'spoken', label: 'Spoken English' },
  ];

  const handleToggleExpand = (courseId: string) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [courseId]: !prev[courseId],
    }));
  };

  const handleSelectOption = (courseId: string, option: WidgetOption) => {
    setCourseWidgetOptions((prev) => ({
      ...prev,
      [courseId]: option,
    }));
    // Auto expand if user clicked a specific option
    setExpandedCourses((prev) => ({
      ...prev,
      [courseId]: true,
    }));
  };

  // Filter courses based on search query and category
  const filteredCourses = useMemo(() => {
    return COURSE_TRACKS.filter((course) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.popularFor?.toLowerCase().includes(q) ||
        course.levels.beginner.episodes.some(
          (ep) => ep.title.toLowerCase().includes(q) || ep.videoTopic.toLowerCase().includes(q)
        ) ||
        course.levels.intermediate.episodes.some(
          (ep) => ep.title.toLowerCase().includes(q) || ep.videoTopic.toLowerCase().includes(q)
        ) ||
        course.levels.advanced.episodes.some(
          (ep) => ep.title.toLowerCase().includes(q) || ep.videoTopic.toLowerCase().includes(q)
        );

      let matchesCat = true;
      if (selectedCategory === 'web') {
        matchesCat = ['HTML', 'CSS', 'JavaScript', 'TypeScript'].includes(course.title);
      } else if (selectedCategory === 'backend') {
        matchesCat = ['Java', 'Python', 'C', 'C++', 'C#', 'PHP'].includes(course.title);
      } else if (selectedCategory === 'data') {
        matchesCat = ['SQL'].includes(course.title);
      } else if (selectedCategory === 'spoken') {
        matchesCat = ['Spoken English'].includes(course.title);
      }

      return matchesSearch && matchesCat;
    });
  }, [searchQuery, selectedCategory]);

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    COURSE_TRACKS.forEach((c) => (next[c.id] = true));
    setExpandedCourses(next);
  };

  const collapseAll = () => {
    setExpandedCourses({});
  };

  return (
    <div id="course-catalog-container" className="space-y-6 animate-fadeIn">
      {/* Spotlight Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-zinc-950 border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <BookOpen size={16} />
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-display text-white">
              Interactive Course Track Widgets
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              12 Full-Row Tracks
            </span>
          </div>
          <p className="text-xs text-zinc-400">
            Click any level option tab on a full-row widget to instantly reveal video lessons, code snippets, syntax summaries, and challenges.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-400 pointer-events-none"
          />
          <input
            id="course-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search language (Python, Java, SQL, C++)..."
            className="w-full pl-9 pr-12 py-2 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-emerald-500 text-white text-xs placeholder:text-zinc-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400 hover:text-emerald-300 text-xs cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Category Pills & Expand/Collapse Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                  : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-emerald-500/40 hover:bg-zinc-850'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={expandAll}
            className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Full-Row Course Widgets List */}
      <div className="space-y-4">
        {filteredCourses.map((course) => {
          const totalEpisodes =
            course.levels.beginner.episodes.length +
            course.levels.intermediate.episodes.length +
            course.levels.advanced.episodes.length;

          const totalHours =
            (course.levels.beginner.estimatedHours || 6) +
            (course.levels.intermediate.estimatedHours || 8) +
            (course.levels.advanced.estimatedHours || 10);

          const userWatchedCount = [
            ...course.levels.beginner.episodes,
            ...course.levels.intermediate.episodes,
            ...course.levels.advanced.episodes,
          ].filter((ep) => currentUser?.watchedEpisodeIds?.includes(ep.id)).length;

          const progressPercent = Math.round((userWatchedCount / totalEpisodes) * 100);
          const isExpanded = !!expandedCourses[course.id];
          const activeOption: WidgetOption = courseWidgetOptions[course.id] || 'beginner';

          return (
            <div
              key={course.id}
              id={`course-widget-${course.id}`}
              className={`w-full rounded-2xl bg-zinc-950 border transition-all duration-200 overflow-hidden ${
                isExpanded
                  ? 'border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.12)]'
                  : 'border-zinc-850 hover:border-zinc-700 shadow-sm hover:shadow-md'
              }`}
            >
              {/* Full-Row Header Bar */}
              <div className="p-4 sm:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-zinc-950">
                {/* Left: Course Identity */}
                <div
                  className="flex items-center gap-3.5 cursor-pointer flex-1 min-w-0"
                  onClick={() => handleToggleExpand(course.id)}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-white shadow-md text-sm shrink-0 border border-white/10"
                    style={{ backgroundColor: course.accentColor }}
                  >
                    {course.title.slice(0, 3).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-base sm:text-lg text-white hover:text-emerald-400 transition-colors truncate">
                        {course.title} Track
                      </h3>
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400">
                        {course.category}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 truncate mt-0.5 max-w-xl">
                      {course.tagline || course.description}
                    </p>
                  </div>
                </div>

                {/* Middle: Stats & Progress */}
                <div className="flex items-center gap-4 shrink-0 w-full lg:w-auto justify-between lg:justify-end">
                  <div className="text-right hidden sm:block">
                    <div className="text-[11px] text-zinc-400">
                      <span>{totalHours}h</span> • <span>{totalEpisodes} episodes</span>
                    </div>
                    <div className="text-xs font-bold text-emerald-400">
                      {progressPercent}% Complete
                    </div>
                  </div>

                  {/* Interactive Option Tabs directly on the row */}
                  <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded-xl border border-zinc-800 overflow-x-auto max-w-full">
                    <button
                      type="button"
                      onClick={() => handleSelectOption(course.id, 'overview')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        isExpanded && activeOption === 'overview'
                          ? 'bg-emerald-500 text-black font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      Overview
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectOption(course.id, 'beginner')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        isExpanded && activeOption === 'beginner'
                          ? 'bg-emerald-500 text-black font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      Beginner ({course.levels.beginner.episodes.length})
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectOption(course.id, 'intermediate')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        isExpanded && activeOption === 'intermediate'
                          ? 'bg-emerald-500 text-black font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      Intermediate ({course.levels.intermediate.episodes.length})
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectOption(course.id, 'advanced')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        isExpanded && activeOption === 'advanced'
                          ? 'bg-emerald-500 text-black font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      Advanced ({course.levels.advanced.episodes.length})
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectOption(course.id, 'challenges')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        isExpanded && activeOption === 'challenges'
                          ? 'bg-emerald-500 text-black font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }`}
                    >
                      Challenges
                    </button>
                  </div>

                  {/* Expand / Collapse Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleExpand(course.id)}
                    className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0"
                    title={isExpanded ? 'Collapse Widget' : 'Expand Widget'}
                  >
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>
              </div>

              {/* Expandable Information Panel */}
              {isExpanded && (
                <div className="border-t border-zinc-850 bg-zinc-900/40 p-4 sm:p-6 animate-fadeIn">
                  {/* OPTION 1: Overview Tab */}
                  {activeOption === 'overview' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2 md:col-span-2">
                          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                            About This Language Track
                          </span>
                          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                            {course.description}
                          </p>
                          <div className="pt-2 flex flex-wrap gap-2 text-xs">
                            <span className="text-zinc-400">Popular for:</span>
                            <span className="font-semibold text-emerald-300">
                              {course.popularFor || 'Industry Backend, Full-stack Engineering, System Design'}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
                          <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider">
                            Track Curriculum Breakdown
                          </span>
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="text-zinc-400">Beginner Tier:</span>
                              <span className="font-bold text-white">
                                {course.levels.beginner.episodes.length} Episodes ({course.levels.beginner.estimatedHours || 6}h)
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-zinc-400">Intermediate Tier:</span>
                              <span className="font-bold text-white">
                                {course.levels.intermediate.episodes.length} Episodes ({course.levels.intermediate.estimatedHours || 8}h)
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-zinc-400">Advanced Tier:</span>
                              <span className="font-bold text-white">
                                {course.levels.advanced.episodes.length} Episodes ({course.levels.advanced.estimatedHours || 10}h)
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onSelectEpisode(course, course.levels.beginner.episodes[0], 'beginner')
                            }
                            className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                          >
                            <Play size={13} />
                            <span>Launch Episode 1</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* OPTION 2, 3, 4: Level Episodes (Beginner / Intermediate / Advanced) */}
                  {(activeOption === 'beginner' ||
                    activeOption === 'intermediate' ||
                    activeOption === 'advanced') && (
                    <div className="space-y-4">
                      {/* Level Intro Banner */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-zinc-900 border border-zinc-800">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase">
                              {course.levels[activeOption].level} Track
                            </span>
                            <h4 className="text-sm font-bold text-white">
                              {course.levels[activeOption].title}
                            </h4>
                          </div>
                          <p className="text-xs text-zinc-400 mt-0.5">
                            {course.levels[activeOption].description}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs text-zinc-400">
                            Badge: <strong className="text-amber-400">{course.levels[activeOption].badge}</strong>
                          </span>
                        </div>
                      </div>

                      {/* Episode Grid inside Widget */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {course.levels[activeOption].episodes.map((ep) => {
                          const epUnlocked =
                            currentUser?.unlockedEpisodeIds?.includes(ep.id) ||
                            currentUser?.watchedEpisodeIds?.includes(ep.id);
                          const epCompleted = currentUser?.watchedEpisodeIds?.includes(ep.id);

                          return (
                            <div
                              key={ep.id}
                              className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-emerald-500/60 transition-all flex flex-col justify-between space-y-3 group"
                            >
                              <div className="space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <div
                                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                                        epCompleted
                                          ? 'bg-emerald-500 text-black'
                                          : epUnlocked
                                          ? 'bg-emerald-600 text-white'
                                          : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
                                      }`}
                                    >
                                      {epCompleted ? (
                                        <Check size={14} />
                                      ) : epUnlocked ? (
                                        <Play size={12} />
                                      ) : (
                                        ep.episodeNumber
                                      )}
                                    </div>
                                    <span className="text-[11px] font-bold text-zinc-400">
                                      Ep {ep.episodeNumber}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-1.5 text-[11px]">
                                    <span className="text-zinc-500">{ep.durationMinutes}m</span>
                                    {epCompleted ? (
                                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                                        Completed
                                      </span>
                                    ) : epUnlocked ? (
                                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                                        Unlocked
                                      </span>
                                    ) : (
                                      <span className="flex items-center gap-0.5 text-amber-400 font-bold text-[10px]">
                                        <Coins size={10} /> 1c
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <h5 className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1">
                                  {ep.title}
                                </h5>

                                <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                                  {ep.videoTopic}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => onSelectEpisode(course, ep, activeOption)}
                                className="w-full py-1.5 px-3 rounded-lg bg-zinc-900 hover:bg-emerald-500 hover:text-black border border-zinc-800 hover:border-emerald-500 text-zinc-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                <Play size={12} />
                                <span>{epCompleted ? 'Rewatch Lecture' : 'Watch & Study Code'}</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* OPTION 5: Challenges & Code Snippets Tab */}
                  {activeOption === 'challenges' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Sample Code Snippet from this Track */}
                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                              <Code2 size={14} /> Core {course.title} Code Template
                            </span>
                            <span className="text-[10px] text-zinc-500">Syntax Reference</span>
                          </div>
                          <pre className="p-3 rounded-lg bg-zinc-900 text-emerald-300 font-mono text-[11px] overflow-x-auto leading-relaxed border border-zinc-850">
                            {course.levels.beginner.episodes[0]?.textSummary?.codeSnippet ||
                              `// ${course.title} Code Challenge Preview\nfunction solveProblem() {\n  return "Ready to code!";\n}`}
                          </pre>
                        </div>

                        {/* Practical Coding Challenge */}
                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3 flex flex-col justify-between">
                          <div className="space-y-2">
                            <span className="text-xs font-bold text-teal-400 flex items-center gap-1.5">
                              <Terminal size={14} /> Practical Track Challenge
                            </span>
                            <p className="text-xs text-zinc-300 leading-relaxed">
                              {course.levels.beginner.episodes[0]?.textSummary?.challenge ||
                                `Implement a clean, robust ${course.title} program testing core syntax and algorithms.`}
                            </p>
                            <p className="text-[11px] text-zinc-500">
                              Solve inside the interactive coding player with instant console execution.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onSelectEpisode(course, course.levels.beginner.episodes[0], 'beginner')
                            }
                            className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                          >
                            <Code2 size={14} />
                            <span>Launch Live Coding Environment</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-16 bg-zinc-950 rounded-2xl border border-zinc-850 p-8 space-y-3">
          <BookOpen size={40} className="mx-auto text-zinc-600" />
          <h3 className="text-base font-bold text-zinc-200">
            No course tracks found for &quot;{searchQuery}&quot;
          </h3>
          <p className="text-xs text-zinc-400 max-w-sm mx-auto">
            Try searching for Python, Java, C++, SQL, TypeScript, or Spoken English.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              setSelectedCategory('all');
            }}
            className="mt-2 px-4 py-2 rounded-xl bg-emerald-500 text-black text-xs font-bold hover:bg-emerald-400 transition-colors cursor-pointer"
          >
            Reset Search
          </button>
        </div>
      )}
    </div>
  );
};
