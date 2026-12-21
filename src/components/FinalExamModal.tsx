import React, { useState, useEffect } from 'react';
import { CourseTrack, User } from '../types';
import { getTrackFinalExam, FinalExamData, EarnedCertificate } from '../data/courseQuizzes';
import { CertificateView } from './CertificateView';
import {
  Award,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  X,
  FileCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FinalExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: CourseTrack;
  currentUser: User | null;
  onCertificateEarned: (certificate: EarnedCertificate) => void;
}

export const FinalExamModal: React.FC<FinalExamModalProps> = ({
  isOpen,
  onClose,
  course,
  currentUser,
  onCertificateEarned,
}) => {
  const examData: FinalExamData = getTrackFinalExam(course.id, course.title);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes timer
  const [timerActive, setTimerActive] = useState(true);
  const [earnedCert, setEarnedCert] = useState<EarnedCertificate | null>(null);

  useEffect(() => {
    setCurrentIdx(0);
    setAnswers({});
    setIsSubmitted(false);
    setTimeRemaining(600);
    setTimerActive(true);
    setEarnedCert(null);
  }, [course]);

  // Exam countdown timer
  useEffect(() => {
    let timer: any = null;
    if (timerActive && !isSubmitted && isOpen) {
      timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setTimerActive(false);
            handleSubmitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [timerActive, isSubmitted, isOpen]);

  if (!isOpen) return null;

  const currentQ = examData.questions[currentIdx];
  const selectedOpt = answers[currentIdx];

  const handleSelect = (optionIdx: number) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [currentIdx]: optionIdx }));
  };

  const handleSubmitExam = () => {
    setIsSubmitted(true);
    setTimerActive(false);

    let score = 0;
    examData.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswerIndex) {
        score++;
      }
    });

    const scorePercentage = Math.round((score / examData.questions.length) * 100);
    const passed = scorePercentage >= examData.passingScorePercentage;

    if (passed && currentUser) {
      const grade: 'Distinction' | 'Honors' | 'Pass' =
        scorePercentage >= 90 ? 'Distinction' : scorePercentage >= 80 ? 'Honors' : 'Pass';

      const cert: EarnedCertificate = {
        id: `cert-${Date.now()}`,
        studentId: currentUser.id,
        studentName: currentUser.name,
        studentAge: currentUser.age || 21,
        studentField: currentUser.fieldOfStudy || 'Computer Science',
        studentUniversity: currentUser.university || 'Skill Swap Peer Academy',
        trackId: course.id,
        trackTitle: `${course.title} Mastery & Software Architecture`,
        scorePercentage,
        grade,
        issuedAt: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        verificationCode: `SS-CERT-${course.title.substring(0, 3).toUpperCase()}-${Math.random()
          .toString(36)
          .substring(2, 8)
          .toUpperCase()}`,
      };

      setEarnedCert(cert);
      onCertificateEarned(cert);

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 },
        });
      } catch (e) {}
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  let totalCorrect = 0;
  examData.questions.forEach((q, idx) => {
    if (answers[idx] === q.correctAnswerIndex) {
      totalCorrect++;
    }
  });
  const scorePct = Math.round((totalCorrect / examData.questions.length) * 100);
  const isPassed = scorePct >= examData.passingScorePercentage;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white font-bold shadow-lg shadow-amber-500/20">
              <Award size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                  Track Final Exam & Certification
                </span>
                <span className="text-xs text-slate-500">10 Questions</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-serif text-slate-900 dark:text-white">
                {course.title} Comprehensive Final Examination
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {/* If certificate earned, render full certificate view! */}
        {isSubmitted && earnedCert ? (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
              <span className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400 flex items-center justify-center gap-1.5">
                <Sparkles size={16} /> Exam Passed with Honors ({scorePct}%)
              </span>
              <p className="text-xs text-emerald-900 dark:text-emerald-200">
                Congratulations {currentUser?.name}! Your verified digital E-Certificate has been generated below and added to your portfolio.
              </p>
            </div>

            <CertificateView certificate={earnedCert} onClose={onClose} />
          </div>
        ) : !isSubmitted ? (
          /* Active Exam View */
          <div className="space-y-6">
            {/* Timer & Question Grid Navigator */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                <Clock size={16} className="text-blue-500" />
                <span>Time Left: {formatTime(timeRemaining)}</span>
              </div>

              {/* 10-Question Navigation Bubbles */}
              <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                {examData.questions.map((_, i) => {
                  const isCurrent = currentIdx === i;
                  const isAns = answers[i] !== undefined;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentIdx(i)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : isAns
                          ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {answeredCount}/{examData.questions.length} Answered
              </span>
            </div>

            {/* Current Question */}
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block mb-1">
                  Question {currentIdx + 1} of {examData.questions.length}
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {currentQ.question}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, oIdx) => {
                  const isSelected = selectedOpt === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleSelect(oIdx)}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3.5 cursor-pointer ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-100 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-slate-400 dark:hover:border-slate-600 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span className="text-xs sm:text-sm font-medium leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                disabled={currentIdx === 0}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                Previous Question
              </button>

              <div className="flex items-center gap-2">
                {currentIdx < examData.questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((prev) => Math.min(examData.questions.length - 1, prev + 1))}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Next Question
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitExam}
                    disabled={answeredCount === 0}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileCheck size={16} />
                    <span>Submit Exam & Grade ({answeredCount}/10)</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Failed Exam View with Explanation breakdown */
          <div className="text-center space-y-6 py-6">
            <div className="w-16 h-16 rounded-3xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 mx-auto flex items-center justify-center">
              <XCircle size={36} />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Exam Score: {scorePct}%</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                You needed {examData.passingScorePercentage}% to earn the official E-Certificate. You answered{' '}
                {totalCorrect} out of 10 questions correctly.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 text-left space-y-1">
              <span className="font-bold flex items-center gap-1">
                <AlertCircle size={14} /> Peer Study Tip:
              </span>
              <p>
                Schedule a 1-on-1 live session with a top-rated peer mentor in <strong>{course.title}</strong>, review the video module text summaries, and retake the exam when ready!
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setIsSubmitted(false);
                  setTimeRemaining(600);
                  setTimerActive(true);
                  setCurrentIdx(0);
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw size={14} />
                <span>Retake Final Exam</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
