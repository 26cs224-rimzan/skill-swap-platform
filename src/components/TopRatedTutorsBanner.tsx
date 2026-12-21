import React from 'react';
import { User } from '../types';
import { UserAvatar } from './UserAvatar';
import {
  Star,
  Sparkles,
  ArrowRightLeft,
  GraduationCap,
  Award,
  ChevronRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface TopRatedTutorsBannerProps {
  users?: User[];
  tutors?: User[];
  currentUser?: User | null;
  searchQuery?: string;
  onSelectTutor: (user: User) => void;
  onProposeSwap?: (user: User) => void;
  onInitiateSwap?: (user: User) => void;
}

export const TopRatedTutorsBanner: React.FC<TopRatedTutorsBannerProps> = ({
  users,
  tutors,
  currentUser,
  searchQuery = '',
  onSelectTutor,
  onProposeSwap,
  onInitiateSwap,
}) => {
  const tutorList = tutors || users || [];
  const handleSwap = onProposeSwap || onInitiateSwap || onSelectTutor;

  // Filter top rated (rating >= 4.80) and sort by rating desc
  const topTutors = [...tutorList]
    .filter((u) => u.rating >= 4.80)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <div
      id="top-rated-tutors-section"
      className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-indigo-900/50 relative overflow-hidden my-6"
    >
      {/* Decorative lighting elements */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={13} className="text-amber-400" />
              Top-Rated Peer Tutors
            </span>
            {searchQuery && (
              <span className="text-xs text-indigo-300 font-medium">
                Matching &quot;{searchQuery}&quot;
              </span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-serif tracking-tight text-white">
            Learn 1-on-1 with Elite University Mentors
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1">
            Exchange your skills with verified students from Stanford, MIT, Johns Hopkins, Wharton, and Berkeley. Earn +2 credits per session!
          </p>
        </div>
      </div>

      {/* Tutors Cards Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {topTutors.map((tutor) => {
          // Check if any offered skill matches search
          const matchingSkill = searchQuery
            ? tutor.skillsOffered.find((s) =>
                s.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
            : null;

          return (
            <div
              key={tutor.id}
              className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:border-amber-400/50 p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between group"
            >
              <div>
                {/* Avatar & Rating header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <UserAvatar
                    name={tutor.name}
                    size="lg"
                    verified={tutor.verifiedStudent}
                    className="ring-2 ring-amber-400/40 shadow-md"
                    onClick={() => onSelectTutor(tutor)}
                  />

                  <div className="text-right">
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 font-black text-xs shadow-sm">
                      <Star size={12} className="fill-slate-950 text-slate-950" />
                      <span>{tutor.rating.toFixed(2)}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {tutor.reviewsCount} reviews
                    </p>
                  </div>
                </div>

                {/* Name & University */}
                <div className="cursor-pointer" onClick={() => onSelectTutor(tutor)}>
                  <h3 className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                    {tutor.name}
                  </h3>
                  <p className="text-xs text-indigo-200 font-medium truncate">
                    {tutor.university}
                  </p>
                  <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">
                    {tutor.fieldOfStudy}
                  </p>
                </div>

                {/* Top Skills Offered */}
                <div className="mt-3 space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Teaching Specialities:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {tutor.skillsOffered.slice(0, 2).map((skill) => {
                      const isHighlighted =
                        searchQuery &&
                        skill.name.toLowerCase().includes(searchQuery.toLowerCase());
                      return (
                        <span
                          key={skill.id}
                          className={`text-[10px] px-2 py-0.5 rounded-lg font-medium truncate max-w-full ${
                            isHighlighted
                              ? 'bg-amber-400 text-slate-950 font-bold ring-2 ring-amber-300'
                              : 'bg-white/10 text-slate-200'
                          }`}
                        >
                          {skill.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectTutor(tutor)}
                  className="flex-1 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer text-center"
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() => handleSwap(tutor)}
                  className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold shadow transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ArrowRightLeft size={12} />
                  <span>Swap</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
