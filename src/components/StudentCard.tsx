import React from 'react';
import { User } from '../types';
import { UserAvatar } from './UserAvatar';
import {
  Star,
  BookOpen,
  GraduationCap,
  Sparkles,
  ArrowRightLeft,
  Clock,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

interface StudentCardProps {
  student: User;
  onProposeSwap: (student: User) => void;
  onViewProfile: (student: User) => void;
  onStartChat: (student: User) => void;
  isCurrentUser: boolean;
}

export const StudentCard: React.FC<StudentCardProps> = ({
  student,
  onProposeSwap,
  onViewProfile,
  onStartChat,
  isCurrentUser,
}) => {
  return (
    <div
      id={`student-card-${student.id}`}
      className="group relative flex flex-col justify-between bg-zinc-950 rounded-xl p-2.5 sm:p-3 border border-zinc-850 hover:border-emerald-500/60 shadow-sm hover:shadow-[0_0_16px_rgba(16,185,129,0.15)] transition-all duration-200"
    >
      {/* Top Header: Micro Avatar, Name, Rating, Field */}
      <div>
        <div className="flex items-start gap-2 mb-1.5">
          <div className="relative cursor-pointer shrink-0" onClick={() => onViewProfile(student)}>
            <UserAvatar
              name={student.name}
              size="md"
              verified={student.verifiedStudent}
              className="ring-1 ring-zinc-800 group-hover:ring-emerald-500 transition-all shadow-sm"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <h3
                onClick={() => onViewProfile(student)}
                className="text-xs font-bold text-white truncate hover:text-emerald-400 transition-colors cursor-pointer"
                title={student.name}
              >
                {student.name}
              </h3>
              <div className="flex items-center gap-0.5 shrink-0 px-1 py-0.2 rounded bg-amber-500/10 text-amber-400 text-[10px] font-bold border border-amber-500/20">
                <Star size={9} className="fill-amber-400 text-amber-400" />
                <span>{student.rating.toFixed(1)}</span>
              </div>
            </div>

            <p className="text-[10px] font-medium text-emerald-400 truncate flex items-center gap-1 mt-0.5">
              <BookOpen size={10} className="shrink-0 text-emerald-500" />
              <span className="truncate">{student.fieldOfStudy}</span>
            </p>

            <p className="text-[9px] text-zinc-400 truncate flex items-center gap-1">
              <GraduationCap size={9} className="shrink-0 text-zinc-500" />
              <span className="truncate">{student.university}</span>
            </p>
          </div>
        </div>

        {/* Teaches Mini Row */}
        <div className="space-y-1 mb-2 text-[10px]">
          <div className="flex items-center gap-1 overflow-hidden">
            <span className="text-[9px] font-bold text-emerald-400 flex items-center gap-0.5 shrink-0 uppercase">
              <Sparkles size={8} /> Teaches:
            </span>
            <div className="flex items-center gap-1 truncate">
              {student.skillsOffered.slice(0, 2).map((skill) => (
                <span
                  key={skill.id}
                  className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[9px] font-medium truncate"
                  title={`${skill.name} (${skill.level})`}
                >
                  {skill.name}
                </span>
              ))}
              {student.skillsOffered.length > 2 && (
                <span className="text-[8px] text-zinc-400 shrink-0">+{student.skillsOffered.length - 2}</span>
              )}
            </div>
          </div>

          {/* Wants Mini Row */}
          <div className="flex items-center gap-1 overflow-hidden">
            <span className="text-[9px] font-bold text-teal-400 flex items-center gap-0.5 shrink-0 uppercase">
              <ArrowRightLeft size={8} /> Wants:
            </span>
            <div className="flex items-center gap-1 truncate">
              {student.skillsWanted.slice(0, 2).map((skill) => (
                <span
                  key={skill.id}
                  className="px-1.5 py-0.2 rounded bg-zinc-900 text-zinc-300 border border-zinc-800 text-[9px] font-medium truncate"
                  title={skill.name}
                >
                  {skill.name}
                </span>
              ))}
              {student.skillsWanted.length > 2 && (
                <span className="text-[8px] text-zinc-400 shrink-0">+{student.skillsWanted.length - 2}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Meta & Compact Actions */}
      <div className="pt-1.5 border-t border-zinc-850 flex items-center justify-between gap-1.5">
        <span className="text-[9px] text-zinc-400 truncate flex items-center gap-0.5">
          <Clock size={9} className="text-zinc-500 shrink-0" />
          <span className="truncate">{student.availability.split(',')[0]}</span>
        </span>

        <div className="flex items-center gap-1 shrink-0">
          {isCurrentUser ? (
            <button
              type="button"
              onClick={() => onViewProfile(student)}
              className="py-1 px-2 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-[10px] font-semibold text-zinc-200 transition-colors flex items-center gap-0.5 cursor-pointer"
            >
              <span>Profile</span>
              <ChevronRight size={10} />
            </button>
          ) : (
            <>
              <button
                id={`propose-swap-btn-${student.id}`}
                type="button"
                onClick={() => onProposeSwap(student)}
                className="py-1 px-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-bold shadow-sm transition-all flex items-center gap-1 cursor-pointer"
              >
                <ArrowRightLeft size={10} />
                <span>Swap</span>
              </button>

              <button
                type="button"
                onClick={() => onViewProfile(student)}
                className="p-1 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                title="View Profile & Reviews"
              >
                <ChevronRight size={11} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

