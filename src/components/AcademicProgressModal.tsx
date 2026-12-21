import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { User } from '../types';
import { SkillSwapLogo } from './SkillSwapLogo';
import {
  X,
  GraduationCap,
  Award,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle2,
  Share2,
  Flame,
  Zap,
  BookOpen,
  Download,
  Check,
  ShieldCheck,
  Star,
  Target,
} from 'lucide-react';

interface AcademicProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
}

export const AcademicProgressModal: React.FC<AcademicProgressModalProps> = ({
  isOpen,
  onClose,
  user,
}) => {
  const [copied, setCopied] = useState(false);
  const progress = user.academicProgress;

  if (!isOpen) return null;

  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0066FF', '#6366F1', '#10B981', '#F59E0B'],
    });
  };

  const handleSharePassport = () => {
    setCopied(true);
    triggerCelebration();
    setTimeout(() => setCopied(false), 2500);
  };

  // Calculate peer exchange reciprocity ratio (hours taught vs learned)
  const totalHours = (progress.hoursTaught + progress.hoursLearned) || 1;
  const taughtPercent = Math.round((progress.hoursTaught / totalHours) * 100);

  return (
    <div
      id="academic-progress-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        id="academic-progress-modal-content"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-3xl my-8 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Gradient Banner */}
        <div className="relative px-6 pt-6 pb-5 bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white">
          <button
            id="academic-progress-close-btn"
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <GraduationCap size={32} className="text-blue-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold font-serif tracking-tight">
                    Academic Skill Passport
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-400/30 text-blue-200 border border-blue-300/40">
                    Verified P2P
                  </span>
                </div>
                <p className="text-xs text-blue-100 mt-0.5">
                  {user.name} • {user.fieldOfStudy} ({user.yearOfStudy})
                </p>
                <p className="text-[11px] text-blue-200/80">{user.university}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="celebrate-milestone-btn"
                type="button"
                onClick={triggerCelebration}
                className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-xs font-semibold text-white border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles size={14} className="text-amber-300" />
                <span>Celebrate</span>
              </button>

              <button
                id="share-transcript-btn"
                type="button"
                onClick={handleSharePassport}
                className="px-3.5 py-1.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-xs font-bold text-white shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check size={14} /> : <Share2 size={14} />}
                <span>{copied ? 'Transcript Copied!' : 'Export Passport'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
          {/* Key Academic Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* GPA */}
            <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50">
              <div className="flex items-center justify-between text-blue-600 dark:text-blue-400 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider">Cumulative GPA</span>
                <Award size={16} />
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">
                {progress.gpa.toFixed(2)}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {progress.academicLevel}
              </p>
            </div>

            {/* Synergy Score */}
            <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50">
              <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider">Synergy Score</span>
                <Zap size={16} />
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">
                {progress.synergyScore}<span className="text-sm font-semibold text-indigo-400">/100</span>
              </p>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-0.5 flex items-center gap-1 font-medium">
                <TrendingUp size={11} />
                <span>High Learning Velocity</span>
              </p>
            </div>

            {/* Swaps Completed */}
            <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50">
              <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider">Swaps Done</span>
                <CheckCircle2 size={16} />
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">
                {progress.completedSwapsCount}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {progress.creditsExchanged} Skill Credits
              </p>
            </div>

            {/* Study Streak */}
            <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/50">
              <div className="flex items-center justify-between text-amber-600 dark:text-amber-400 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider">Study Streak</span>
                <Flame size={16} />
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">
                {progress.studyStreakDays} <span className="text-xs font-semibold text-amber-500">Days</span>
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                Active Peer Mentor
              </p>
            </div>
          </div>

          {/* Balanced Reciprocal Barter Ratio */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-blue-500" />
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  Peer Exchange Balance (Give & Take Equilibrium)
                </h3>
              </div>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                {progress.hoursTaught + progress.hoursLearned} Total Hours
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex">
                <div
                  style={{ width: `${taughtPercent}%` }}
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-700"
                  title={`Hours Taught: ${progress.hoursTaught} hrs (${taughtPercent}%)`}
                />
                <div
                  style={{ width: `${100 - taughtPercent}%` }}
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-700"
                  title={`Hours Learned: ${progress.hoursLearned} hrs (${100 - taughtPercent}%)`}
                />
              </div>

              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span>Hours Taught: <strong>{progress.hoursTaught} hrs</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span>Hours Learned: <strong>{progress.hoursLearned} hrs</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Milestones */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Target size={16} className="text-indigo-500" />
                Active Academic Milestones & Certifications
              </h3>
            </div>

            <div className="space-y-2.5">
              {progress.milestones.map((m) => {
                const percent = Math.min(100, Math.round((m.current / m.target) * 100));
                return (
                  <div
                    key={m.id}
                    className="p-3.5 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm"
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {m.title}
                      </span>
                      <span className="font-bold text-blue-600 dark:text-blue-400">
                        {m.current} / {m.target} {m.unit} ({percent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${percent}%` }}
                        className={`h-full rounded-full transition-all duration-700 ${
                          percent >= 100
                            ? 'bg-emerald-500'
                            : 'bg-gradient-to-r from-blue-500 to-indigo-600'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Earned Badges Showcase */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-amber-500" />
              Earned Academic & Mentor Badges
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {progress.badges.map((b) => (
                <div
                  key={b.id}
                  className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/40 dark:from-slate-800/80 dark:to-slate-800/40 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                        {b.tier}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">{b.unlockedAt}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{b.title}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                    <ShieldCheck size={12} />
                    <span>Peer Verified</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Offered Endorsements Summary */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 mb-2.5 flex items-center gap-2">
              <BookOpen size={16} className="text-blue-500" />
              Verified Competencies & Peer Endorsements
            </h3>

            <div className="flex flex-wrap gap-2">
              {user.skillsOffered.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                >
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {skill.name}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 font-bold">
                    {skill.level}
                  </span>
                  <span className="flex items-center gap-0.5 text-[10px] font-bold text-amber-500">
                    <Star size={11} className="fill-amber-500" />
                    <span>{skill.endorsements} endorsements</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
