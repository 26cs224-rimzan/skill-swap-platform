import React, { useState, useEffect, useRef } from 'react';
import { CourseTrack, CourseEpisode, User } from '../types';
import { EpisodeQuizModal } from './EpisodeQuizModal';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Lock,
  Unlock,
  Coins,
  Copy,
  Check,
  Code2,
  BookOpen,
  FileText,
  HelpCircle,
  X,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Layers,
  Award,
  Clock,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CoursePlayerModalProps {
  course: CourseTrack;
  initialEpisode: CourseEpisode;
  initialLevel: 'beginner' | 'intermediate' | 'advanced';
  currentUser: User | null;
  isOpen: boolean;
  onClose: () => void;
  onUnlockEpisode: (episodeId: string, creditCost: number) => boolean;
  onCompleteEpisode: (episodeId: string) => void;
  onOpenUpload: () => void;
}

export const CoursePlayerModal: React.FC<CoursePlayerModalProps> = ({
  course,
  initialEpisode,
  initialLevel,
  currentUser,
  isOpen,
  onClose,
  onUnlockEpisode,
  onCompleteEpisode,
  onOpenUpload,
}) => {
  const [currentLevelKey, setCurrentLevelKey] = useState<'beginner' | 'intermediate' | 'advanced'>(
    initialLevel || 'beginner'
  );
  const [currentEpisode, setCurrentEpisode] = useState<CourseEpisode>(initialEpisode);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0); // 0 to 100
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState<'summary' | 'code' | 'playlist'>('summary');
  const [copiedCode, setCopiedCode] = useState(false);
  const [showChallengeSolution, setShowChallengeSolution] = useState(false);
  const [insufficientCreditsAlert, setInsufficientCreditsAlert] = useState(false);
  const [quizModalOpen, setQuizModalOpen] = useState(false);

  const isUnlocked =
    currentUser?.unlockedEpisodeIds?.includes(currentEpisode.id) ||
    currentUser?.watchedEpisodeIds?.includes(currentEpisode.id) ||
    false;

  const isCompleted = currentUser?.watchedEpisodeIds?.includes(currentEpisode.id) || false;

  useEffect(() => {
    setCurrentEpisode(initialEpisode);
    setCurrentLevelKey(initialLevel || 'beginner');
    setIsPlaying(false);
    setPlaybackProgress(0);
    setShowChallengeSolution(false);
  }, [initialEpisode, initialLevel]);

  // Video progress timer simulation
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setPlaybackProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            if (!isCompleted) {
              onCompleteEpisode(currentEpisode.id);
            }
            return 100;
          }
          return prev + 1.2 * playbackSpeed;
        });
      }, 500);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, playbackSpeed, isCompleted, currentEpisode.id, onCompleteEpisode]);

  if (!isOpen) return null;

  const handlePlayToggle = () => {
    if (!isUnlocked) {
      handleUnlockAttempt();
      return;
    }
    setIsPlaying(!isPlaying);
  };

  const handleUnlockAttempt = () => {
    if (!currentUser) return;
    if (currentUser.creditBalance < currentEpisode.creditCost && !isUnlocked) {
      setInsufficientCreditsAlert(true);
      return;
    }
    const success = onUnlockEpisode(currentEpisode.id, currentEpisode.creditCost);
    if (success) {
      setIsPlaying(true);
      setInsufficientCreditsAlert(false);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
      } catch (e) {}
    } else {
      setInsufficientCreditsAlert(true);
    }
  };

  const handleCopyCode = () => {
    if (currentEpisode.textSummary.codeSnippet) {
      navigator.clipboard.writeText(currentEpisode.textSummary.codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleMarkCompleted = () => {
    onCompleteEpisode(currentEpisode.id);
    try {
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.5 },
      });
    } catch (e) {}
  };

  const currentLevelTrack = course.levels[currentLevelKey];

  return (
    <div
      id="course-player-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="course-player-modal-card"
        className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[95vh] animate-in zoom-in-95 duration-150"
      >
        {/* Top Header Bar */}
        <div className="p-4 px-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-md shrink-0"
              style={{ backgroundColor: course.accentColor }}
            >
              {course.title.slice(0, 2).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {course.title} • {currentLevelTrack.title}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-md font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  Episode {currentEpisode.episodeNumber}
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                {currentEpisode.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* 5-Question Episode Quiz Button */}
            <button
              type="button"
              onClick={() => setQuizModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-bold shadow-sm shadow-indigo-500/20 transition-all cursor-pointer"
            >
              <HelpCircle size={14} />
              <span>Take 5-Q Quiz</span>
            </button>

            {/* Live Credit Balance Pill */}
            {currentUser && (
              <div
                id="player-wallet-badge"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 text-amber-800 dark:text-amber-300 text-xs font-bold"
                title="Your Available Credit Balance"
              >
                <Coins size={14} className="text-amber-500" />
                <span>{currentUser.creditBalance} Credits</span>
              </div>
            )}

            <button
              id="close-player-modal-btn"
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Main Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-hidden">
          {/* Left Column: Interactive Video Player (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col bg-slate-950 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-slate-800 relative justify-between">
            {/* Simulated Video Canvas Container */}
            <div className="relative aspect-video w-full rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-zinc-950 border border-slate-800/90 shadow-2xl overflow-hidden flex flex-col justify-between p-4 sm:p-6">
              {/* Subtle animated grid background */}
              <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />

              {/* Video Overlay Info */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-600/90 text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow">
                    HD 1080P
                  </span>
                  <span className="text-xs text-slate-300 font-medium truncate max-w-[200px]">
                    {course.title}: {currentEpisode.title}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <Clock size={13} />
                  <span>{currentEpisode.durationMinutes}:00</span>
                </div>
              </div>

              {/* Video Central Stage Content */}
              <div className="relative z-10 my-auto text-center py-4 px-2">
                {!isUnlocked ? (
                  /* Locked State with Credit Unlock Action */
                  <div className="flex flex-col items-center justify-center space-y-3 animate-in fade-in">
                    <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center shadow-inner">
                      <Lock size={30} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        Unlock Episode Module
                      </h3>
                      <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                        Watch this module for 1 credit. Includes high-definition video, interactive code walkthrough, and full text summary.
                      </p>
                    </div>

                    <button
                      id="unlock-episode-btn"
                      type="button"
                      onClick={handleUnlockAttempt}
                      className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-sm shadow-lg shadow-amber-500/30 hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Coins size={18} />
                      <span>Unlock & Watch (-1 Credit)</span>
                    </button>

                    {insufficientCreditsAlert && (
                      <div className="p-3 rounded-xl bg-rose-950/70 border border-rose-800 text-rose-300 text-xs font-medium max-w-sm animate-in slide-in-from-top-1">
                        <p className="font-bold">Insufficient Credits!</p>
                        <p className="mt-0.5">
                          You have {currentUser?.creditBalance || 0} credits. Upload a study guide to earn +1 credit instantly!
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenUpload();
                          }}
                          className="mt-2 text-xs font-bold text-amber-400 underline hover:text-amber-300"
                        >
                          → Upload Study Content (+1 Credit)
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Unlocked Video Canvas */
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-emerald-400 text-xs font-semibold">
                      <Zap size={14} />
                      <span>Live Interactive Module • {course.title} {currentLevelTrack.level}</span>
                    </div>

                    {/* Animated Code Visualization Box */}
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 max-w-md mx-auto text-left font-mono text-[11px] text-slate-300 shadow-inner overflow-hidden">
                      <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-800 text-slate-500 text-[10px]">
                        <span>topic: {currentEpisode.videoTopic.slice(0, 30)}...</span>
                        <span className="text-emerald-400">● Live Preview</span>
                      </div>
                      <p className="text-indigo-300">// {currentEpisode.textSummary.overview.slice(0, 70)}...</p>
                      <p className="text-emerald-400 mt-1">
                        {currentEpisode.textSummary.syntaxSummary?.slice(0, 60) || 'console.log("Ready");'}
                      </p>
                    </div>

                    {/* Big Center Play/Pause button */}
                    <button
                      id="video-center-play-btn"
                      type="button"
                      onClick={handlePlayToggle}
                      className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-xl shadow-blue-600/40 hover:scale-110 transition-transform cursor-pointer mx-auto"
                    >
                      {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                    </button>
                  </div>
                )}
              </div>

              {/* Video Bottom Scrub Bar & Controls */}
              <div className="relative z-10 space-y-2 pt-2 border-t border-slate-800/80">
                {/* Scrub Progress Slider */}
                <div
                  className="w-full bg-slate-800 h-2 rounded-full cursor-pointer overflow-hidden relative"
                  onClick={(e) => {
                    if (!isUnlocked) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    const percent = (clickX / rect.width) * 100;
                    setPlaybackProgress(Math.min(100, Math.max(0, percent)));
                  }}
                >
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
                    style={{ width: `${playbackProgress}%` }}
                  />
                </div>

                {/* Controls Strip */}
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handlePlayToggle}
                      className="text-white hover:text-blue-400 transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause size={17} /> : <Play size={17} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPlaybackProgress(0)}
                      className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                      title="Restart Video"
                    >
                      <RotateCcw size={15} />
                    </button>

                    <span className="font-mono text-[11px] text-slate-400">
                      {Math.floor((playbackProgress / 100) * currentEpisode.durationMinutes)}:
                      {String(
                        Math.floor((((playbackProgress / 100) * currentEpisode.durationMinutes) % 1) * 60)
                      ).padStart(2, '0')}{' '}
                      / {currentEpisode.durationMinutes}:00
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Playback speed selector */}
                    <div className="flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded-lg border border-slate-800 text-[11px]">
                      {[1, 1.25, 1.5, 2].map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setPlaybackSpeed(spd)}
                          className={`px-1.5 py-0.5 rounded font-mono ${
                            playbackSpeed === spd ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions under Video: Completion Status */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                {isCompleted ? (
                  <span className="flex items-center gap-1.5 text-emerald-400 font-semibold bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800">
                    <CheckCircle2 size={15} />
                    Module Completed (+{currentEpisode.durationMinutes} mins added)
                  </span>
                ) : (
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <BookOpen size={14} className="text-blue-400" />
                    Episode {currentEpisode.episodeNumber} • {currentLevelTrack.level} Track
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuizModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <HelpCircle size={14} />
                  <span>5-Q Quiz</span>
                </button>

                {isUnlocked && !isCompleted && (
                  <button
                    id="mark-completed-btn"
                    type="button"
                    onClick={handleMarkCompleted}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 size={14} />
                    <span>Mark as Completed</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Text Summary, Code & Playlist Tabs (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col bg-white dark:bg-slate-900 overflow-hidden">
            {/* Tabs Header */}
            <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-1 bg-slate-50 dark:bg-slate-900/60">
              <button
                type="button"
                onClick={() => setActiveTab('summary')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'summary'
                    ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200/80 dark:border-slate-700'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <FileText size={14} />
                <span>Text Summary</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('code')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'code'
                    ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200/80 dark:border-slate-700'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Code2 size={14} />
                <span>Code & Challenge</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('playlist')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'playlist'
                    ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200/80 dark:border-slate-700'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Layers size={14} />
                <span>Track Episodes</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {activeTab === 'summary' && (
                <div className="space-y-4 text-xs animate-in fade-in">
                  {/* Overview */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5 flex items-center gap-1.5">
                      <BookOpen size={15} className="text-blue-500" />
                      Episode Overview
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {currentEpisode.textSummary.overview}
                    </p>
                  </div>

                  {/* Key Concepts Bullet Points */}
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-2">
                      Key Concepts Covered
                    </h4>
                    <ul className="space-y-2">
                      {currentEpisode.textSummary.keyConcepts.map((concept, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/40 text-slate-700 dark:text-slate-300"
                        >
                          <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-snug">{concept}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Practical Application */}
                  <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 text-indigo-900 dark:text-indigo-200">
                    <h5 className="font-bold text-xs flex items-center gap-1.5 mb-1">
                      <Sparkles size={14} className="text-indigo-600 dark:text-indigo-400" />
                      Real-World Engineering Application
                    </h5>
                    <p className="text-[11px] leading-relaxed opacity-90">
                      {currentEpisode.textSummary.practicalApplication}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'code' && (
                <div className="space-y-4 text-xs animate-in fade-in">
                  {/* Code Snippet Box */}
                  {currentEpisode.textSummary.codeSnippet && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-700 dark:text-slate-300">
                          {course.title} Code Template
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyCode}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          {copiedCode ? (
                            <>
                              <Check size={12} className="text-emerald-500" />
                              <span className="text-emerald-500">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} />
                              <span>Copy Snippet</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="p-3.5 rounded-2xl bg-slate-950 text-slate-100 font-mono text-[11px] overflow-x-auto border border-slate-800 leading-relaxed shadow-inner">
                        <code>{currentEpisode.textSummary.codeSnippet}</code>
                      </pre>
                    </div>
                  )}

                  {/* Syntax Summary */}
                  {currentEpisode.textSummary.syntaxSummary && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 text-xs">
                      <span className="font-bold">Syntax Rule: </span>
                      {currentEpisode.textSummary.syntaxSummary}
                    </div>
                  )}

                  {/* Practice Challenge */}
                  {currentEpisode.textSummary.challenge && (
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <Award size={15} className="text-amber-500" />
                          Hands-On Coding Challenge
                        </h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                          +10 XP
                        </span>
                      </div>

                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {currentEpisode.textSummary.challenge}
                      </p>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setShowChallengeSolution(!showChallengeSolution)}
                          className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer flex items-center gap-1"
                        >
                          <span>{showChallengeSolution ? 'Hide Hint & Solution' : 'Show Solution Guide'}</span>
                          <ChevronRight size={13} className={showChallengeSolution ? 'rotate-90' : ''} />
                        </button>

                        {showChallengeSolution && (
                          <div className="mt-2 p-3 rounded-xl bg-slate-900 text-emerald-400 font-mono text-[11px] border border-slate-800 animate-in fade-in">
                            <p className="text-slate-400 mb-1">// Solution Hint:</p>
                            <p>Break the problem down into pure immutable functions and verify boundary conditions with test cases.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'playlist' && (
                <div className="space-y-4 animate-in fade-in">
                  {/* Level Switcher inside player */}
                  <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
                    {(['beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          setCurrentLevelKey(lvl);
                          const firstEp = course.levels[lvl].episodes[0];
                          if (firstEp) setCurrentEpisode(firstEp);
                        }}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                          currentLevelKey === lvl
                            ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                            : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {currentLevelTrack.episodes.map((ep) => {
                      const isCurrent = ep.id === currentEpisode.id;
                      const epUnlocked =
                        currentUser?.unlockedEpisodeIds?.includes(ep.id) ||
                        currentUser?.watchedEpisodeIds?.includes(ep.id);
                      const epDone = currentUser?.watchedEpisodeIds?.includes(ep.id);

                      return (
                        <div
                          key={ep.id}
                          onClick={() => setCurrentEpisode(ep)}
                          className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isCurrent
                              ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-300 dark:border-blue-700 shadow-sm'
                              : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                          }`}
                        >
                          <div className="flex items-center gap-3 overflow-hidden">
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                                epDone
                                  ? 'bg-emerald-500 text-white'
                                  : epUnlocked
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {epDone ? <CheckCircle2 size={16} /> : epUnlocked ? <Play size={14} /> : <Lock size={14} />}
                            </div>

                            <div className="overflow-hidden">
                              <p
                                className={`text-xs font-bold truncate ${
                                  isCurrent
                                    ? 'text-blue-700 dark:text-blue-300'
                                    : 'text-slate-800 dark:text-slate-200'
                                }`}
                              >
                                Ep {ep.episodeNumber}: {ep.title}
                              </p>
                              <p className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                                <span>{ep.durationMinutes} mins</span>
                                <span>•</span>
                                <span className="text-amber-600 dark:text-amber-400 font-semibold">
                                  {epUnlocked ? 'Unlocked' : `${ep.creditCost} Credit`}
                                </span>
                              </p>
                            </div>
                          </div>

                          <ChevronRight
                            size={16}
                            className={`shrink-0 ${isCurrent ? 'text-blue-600' : 'text-slate-400'}`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Episode Quiz Sub-Modal */}
      {quizModalOpen && (
        <EpisodeQuizModal
          isOpen={quizModalOpen}
          onClose={() => setQuizModalOpen(false)}
          episode={currentEpisode}
          course={course}
          currentUser={currentUser}
          onQuizPassed={(score) => {
            handleMarkCompleted();
          }}
        />
      )}
    </div>
  );
};

