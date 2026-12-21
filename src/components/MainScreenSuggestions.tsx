import React, { useState, useMemo } from 'react';
import { User, CourseTrack } from '../types';
import { COURSE_TRACKS } from '../data/courseTracks';
import { UserAvatar } from './UserAvatar';
import {
  Sparkles,
  ArrowRightLeft,
  BookOpen,
  Award,
  Zap,
  ChevronRight,
  TrendingUp,
  Flame,
  Clock,
  Star,
  CheckCircle2,
  Video,
  Plus,
  Coins,
  Compass,
  X,
} from 'lucide-react';

interface MainScreenSuggestionsProps {
  currentUser: User | null;
  users: User[];
  onSelectTrack: (track: CourseTrack) => void;
  onProposeSwap: (student: User) => void;
  onViewProfile: (student: User) => void;
  onOpenCertifications: () => void;
  onOpenLiveSessions: () => void;
  onOpenUpload: () => void;
  onOpenWallet: () => void;
}

export const MainScreenSuggestions: React.FC<MainScreenSuggestionsProps> = ({
  currentUser,
  users,
  onSelectTrack,
  onProposeSwap,
  onViewProfile,
  onOpenCertifications,
  onOpenLiveSessions,
  onOpenUpload,
  onOpenWallet,
}) => {
  const [activeSuggestionTab, setActiveSuggestionTab] = useState<'all' | 'peers' | 'courses' | 'quests'>('all');
  const [isMinimized, setIsMinimized] = useState(false);

  // Compute smart peer matches (students who teach what current user wants, or want what current user teaches)
  const matchedPeers = useMemo(() => {
    if (!currentUser) return users.filter((u) => u.id !== 'user-1').slice(0, 4);

    const wantedSkillNames = currentUser.skillsWanted.map((s) => s.name.toLowerCase());
    const offeredSkillNames = currentUser.skillsOffered.map((s) => s.name.toLowerCase());

    return users
      .filter((u) => u.id !== currentUser.id)
      .map((student) => {
        // Calculate match score
        const teachesWhatIWant = student.skillsOffered.some((so) =>
          wantedSkillNames.some((w) => so.name.toLowerCase().includes(w) || w.includes(so.name.toLowerCase()))
        );
        const wantsWhatITeach = student.skillsWanted.some((sw) =>
          offeredSkillNames.some((o) => sw.name.toLowerCase().includes(o) || o.includes(sw.name.toLowerCase()))
        );

        let matchScore = 70;
        let matchReason = 'Top-rated university peer';
        if (teachesWhatIWant && wantsWhatITeach) {
          matchScore = 99;
          matchReason = 'Perfect 2-Way Match: Mutual skills alignment';
        } else if (teachesWhatIWant) {
          matchScore = 92;
          matchReason = `Teaches topics on your learning list`;
        } else if (wantsWhatITeach) {
          matchScore = 88;
          matchReason = `Needs mentorship in ${student.skillsWanted[0]?.name || 'your field'}`;
        } else if (student.rating >= 4.85) {
          matchScore = 84;
          matchReason = 'Top-ranked tutor on campus';
        }

        return {
          student,
          matchScore,
          matchReason,
        };
      })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4);
  }, [currentUser, users]);

  // Recommended tracks
  const recommendedTracks = useMemo(() => {
    // Pick 3 trending tracks
    return COURSE_TRACKS.slice(0, 3);
  }, []);

  if (isMinimized) {
    return (
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-slate-900/60 border border-blue-500/30 text-slate-100 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-blue-500/20 text-blue-400">
            <Sparkles size={16} />
          </div>
          <span className="text-xs font-bold">
            Smart Suggestions Window ({matchedPeers.length} Peer Matches & Courses Ready)
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          className="text-xs font-semibold text-blue-400 hover:text-blue-300 px-3 py-1 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 transition-all cursor-pointer"
        >
          Expand Suggestions
        </button>
      </div>
    );
  }

  return (
    <section
      id="main-screen-suggestions-window"
      aria-label="Personalized Recommendations"
      className="relative rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white p-5 sm:p-6 border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.12)] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-72 h-72 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-inner">
            <Sparkles size={22} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold font-display tracking-tight text-white">
                Personalized Learning & Peer Swap Suggestions
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 border border-emerald-400/40 text-emerald-400">
                AI Match
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Curated for <strong className="text-white">{currentUser?.name || 'You'}</strong> based on your skills, wanted topics, and study progress.
            </p>
          </div>
        </div>

        {/* Filter chips & Minimize button */}
        <div className="flex items-center gap-2 self-start md:self-auto overflow-x-auto">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-900 border border-zinc-800 text-xs">
            <button
              type="button"
              onClick={() => setActiveSuggestionTab('all')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                activeSuggestionTab === 'all'
                  ? 'bg-emerald-500 text-black font-bold shadow-sm'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setActiveSuggestionTab('peers')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                activeSuggestionTab === 'peers'
                  ? 'bg-emerald-500 text-black font-bold shadow-sm'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              Matched Peers ({matchedPeers.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveSuggestionTab('courses')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                activeSuggestionTab === 'courses'
                  ? 'bg-emerald-500 text-black font-bold shadow-sm'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              Top Tracks
            </button>
            <button
              type="button"
              onClick={() => setActiveSuggestionTab('quests')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                activeSuggestionTab === 'quests'
                  ? 'bg-emerald-500 text-black font-bold shadow-sm'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              Credit Quests
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMinimized(true)}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Minimize suggestions"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="relative z-10 pt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Section 1: Top Matched Peer Swaps */}
        {(activeSuggestionTab === 'all' || activeSuggestionTab === 'peers') && (
          <div className={`space-y-3 ${activeSuggestionTab === 'peers' ? 'col-span-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 space-y-0' : ''}`}>
            <div className="flex items-center justify-between text-xs font-bold text-zinc-300 mb-1">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <ArrowRightLeft size={14} />
                Recommended Peer Swaps
              </span>
              <span className="text-[10px] text-zinc-400 font-normal">Based on wanted skills</span>
            </div>

            {matchedPeers.slice(0, activeSuggestionTab === 'peers' ? 4 : 2).map(({ student, matchScore, matchReason }) => (
              <div
                key={student.id}
                className="p-3.5 rounded-2xl bg-zinc-900/90 hover:bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start gap-3 mb-2.5">
                    <UserAvatar
                      name={student.name}
                      size="lg"
                      verified={student.verifiedStudent}
                      onClick={() => onViewProfile(student)}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4
                          onClick={() => onViewProfile(student)}
                          className="text-xs font-bold text-white truncate hover:text-emerald-400 cursor-pointer"
                        >
                          {student.name}
                        </h4>
                        <span className="text-[10px] font-black px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/30">
                          {matchScore}% Match
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                        {student.university}
                      </p>
                      <p className="text-[10px] text-emerald-400 font-medium truncate mt-0.5">
                        {matchReason}
                      </p>
                    </div>
                  </div>

                  {/* Skills preview */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {student.skillsOffered.slice(0, 2).map((s) => (
                      <span
                        key={s.id}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/30"
                      >
                        Teaches {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-zinc-800">
                  <button
                    type="button"
                    onClick={() => onProposeSwap(student)}
                    className="flex-1 py-1.5 px-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-black text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                  >
                    <ArrowRightLeft size={12} />
                    <span>Propose Swap</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewProfile(student)}
                    className="py-1.5 px-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Section 2: Recommended Course Tracks */}
        {(activeSuggestionTab === 'all' || activeSuggestionTab === 'courses') && (
          <div className={`space-y-3 ${activeSuggestionTab === 'courses' ? 'col-span-full grid grid-cols-1 sm:grid-cols-3 gap-3 space-y-0' : ''}`}>
            <div className="flex items-center justify-between text-xs font-bold text-zinc-300 mb-1">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <BookOpen size={14} />
                Suggested Tracks
              </span>
              <span className="text-[10px] text-zinc-400 font-normal">Next up for you</span>
            </div>

            {recommendedTracks.slice(0, activeSuggestionTab === 'courses' ? 3 : 2).map((track) => (
              <div
                key={track.id}
                className="p-3.5 rounded-2xl bg-zinc-900/90 hover:bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{track.icon}</span>
                      <div>
                        <h4 className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">
                          {track.language} Track
                        </h4>
                        <span className="text-[10px] text-emerald-400 font-medium">
                          {track.levels.beginner.badge}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-zinc-400 px-2 py-0.5 rounded-full bg-zinc-800">
                      {track.levels.beginner.estimatedHours}h total
                    </span>
                  </div>

                  <p className="text-[11px] text-zinc-400 line-clamp-2 mb-3">
                    {track.levels.beginner.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTrack(track)}
                  className="w-full py-1.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <span>Start Learning Now</span>
                  <ChevronRight size={13} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Section 3: Credit Quests & Accelerators */}
        {(activeSuggestionTab === 'all' || activeSuggestionTab === 'quests') && (
          <div className={`space-y-3 ${activeSuggestionTab === 'quests' ? 'col-span-full grid grid-cols-1 sm:grid-cols-3 gap-3 space-y-0' : ''}`}>
            <div className="flex items-center justify-between text-xs font-bold text-zinc-300 mb-1">
              <span className="flex items-center gap-1.5 text-amber-400">
                <Coins size={14} className="text-amber-400" />
                Credit Boost Quests
              </span>
              <span className="text-[10px] text-zinc-400 font-normal">Fast earn actions</span>
            </div>

            {/* Quest 1: Final Exam & Certificate (+3) */}
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/30 hover:border-amber-400/60 transition-all flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
                  <Award size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold text-white">
                      Pass Final Exam
                    </h4>
                    <span className="text-[10px] font-black px-1.5 py-0.2 rounded bg-amber-400 text-slate-950">
                      +3 Credits
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Take the 10-question test & earn a verified credential
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenCertifications}
                className="py-1.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shrink-0 transition-colors cursor-pointer"
              >
                Take Exam
              </button>
            </div>

            {/* Quest 2: Upload Study Notes (+1) */}
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 hover:border-emerald-400/60 transition-all flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
                  <BookOpen size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold text-white">
                      Share Study Notes
                    </h4>
                    <span className="text-[10px] font-black px-1.5 py-0.2 rounded bg-emerald-400 text-slate-950">
                      +1 Credit
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Upload cheat sheets or summaries for fellow peers
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenUpload}
                className="py-1.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black shrink-0 transition-colors cursor-pointer"
              >
                Upload
              </button>
            </div>

            {/* Quest 3: Host or Join Live 1-on-1 Session (+2) */}
            <div className="p-3.5 rounded-2xl bg-green-500/10 border border-emerald-500/30 hover:border-emerald-400/60 transition-all flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
                  <Video size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold text-white">
                      Live Study Session
                    </h4>
                    <span className="text-[10px] font-black px-1.5 py-0.2 rounded bg-emerald-400 text-black">
                      +2 Credits
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Solve real-time coding doubts in 1-on-1 rooms
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenLiveSessions}
                className="py-1.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black shrink-0 transition-colors cursor-pointer"
              >
                Join Room
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
