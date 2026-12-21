import React, { useState } from 'react';
import { CourseEpisode, CourseTrack, User } from '../types';
import { EPISODE_QUIZZES, QuizQuestion } from '../data/courseQuizzes';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Award,
  Sparkles,
  ArrowRight,
  RotateCcw,
  BookOpen,
  X,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface EpisodeQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  episode: CourseEpisode;
  course: CourseTrack;
  currentUser: User | null;
  onQuizPassed?: (score: number) => void;
}

export const EpisodeQuizModal: React.FC<EpisodeQuizModalProps> = ({
  isOpen,
  onClose,
  episode,
  course,
  currentUser,
  onQuizPassed,
}) => {
  const quizData = EPISODE_QUIZZES[episode.id] || {
    episodeId: episode.id,
    title: `${episode.title} Knowledge Check`,
    questions: [
      {
        id: `${episode.id}-q1`,
        question: `What is the central concept taught in "${episode.title}"?`,
        options: [
          episode.textSummary.keyConcepts[0] || 'Core language syntax and fundamentals',
          'Database optimization algorithms',
          'Network packet routing protocols',
          'Hardware motherboard layout',
        ],
        correctAnswerIndex: 0,
        explanation: `In "${episode.title}", the core focus is ${episode.textSummary.overview}`,
      },
      {
        id: `${episode.id}-q2`,
        question: `Which practical application is highlighted for this module?`,
        options: [
          'Compiling firmware directly onto microcontrollers',
          episode.textSummary.practicalApplication || 'Building robust modular real-world applications',
          'Disabling all software security measures',
          'Replacing the operating system kernel',
        ],
        correctAnswerIndex: 1,
        explanation: `The practical application emphasizes: ${episode.textSummary.practicalApplication}`,
      },
      {
        id: `${episode.id}-q3`,
        question: `Why is understanding ${episode.videoTopic} essential before moving to intermediate levels?`,
        options: [
          'It provides foundational building blocks for scalable architecture and problem solving',
          'It allows skipping all future coding exercises',
          'It automatically fixes all compiler warnings',
          'It replaces the need for version control',
        ],
        correctAnswerIndex: 0,
        explanation: 'Foundational concepts provide the mental model required for advanced logic and clean design.',
      },
      {
        id: `${episode.id}-q4`,
        question: `What best practice should you apply when working with ${course.title}?`,
        options: [
          'Writing clear, readable code with descriptive variable naming and proper error handling',
          'Writing all code without any indentation',
          'Never testing code locally',
          'Using random character names for variables',
        ],
        correctAnswerIndex: 0,
        explanation: 'Clean code, meaningful naming, and defensiveness are standard industry best practices.',
      },
      {
        id: `${episode.id}-q5`,
        question: `How does mastering this module help your peer skill swaps?`,
        options: [
          'It gives you concrete skills to teach other students and collaborate on projects with confidence',
          'It makes all live sessions unnecessary',
          'It prevents you from learning other languages',
          'It restricts your access to the study room',
        ],
        correctAnswerIndex: 0,
        explanation: 'Mastering modular topics enables effective peer teaching and collaborative skill exchanges.',
      },
    ],
  };

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const currentQuestion = quizData.questions[currentQuestionIndex];
  const selectedAnswer = selectedAnswers[currentQuestionIndex];
  const isAnswered = selectedAnswer !== undefined;

  const handleSelectOption = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestionIndex]: index }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsSubmitted(true);
      // Calculate score
      let correctCount = 0;
      quizData.questions.forEach((q, i) => {
        if (selectedAnswers[i] === q.correctAnswerIndex) {
          correctCount++;
        }
      });
      const scorePct = Math.round((correctCount / quizData.questions.length) * 100);
      if (scorePct >= 80) {
        try {
          confetti({
            particleCount: 60,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch (e) {}
        if (onQuizPassed) onQuizPassed(scorePct);
      }
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowExplanation(false);
    setIsSubmitted(false);
  };

  // Calculate score summary
  let correctTotal = 0;
  quizData.questions.forEach((q, i) => {
    if (selectedAnswers[i] === q.correctAnswerIndex) {
      correctTotal++;
    }
  });
  const finalPercentage = Math.round((correctTotal / quizData.questions.length) * 100);
  const passed = finalPercentage >= 80;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
              <HelpCircle size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                5-Question Episode Quiz
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white line-clamp-1">
                {episode.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {!isSubmitted ? (
          /* Active Question View */
          <div className="space-y-6">
            {/* Progress Bar & Counter */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>
                  Question {currentQuestionIndex + 1} of {quizData.questions.length}
                </span>
                <span>{Math.round(((currentQuestionIndex + 1) / quizData.questions.length) * 100)}% Complete</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300"
                  style={{
                    width: `${((currentQuestionIndex + 1) / quizData.questions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Question Text */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
              <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                {currentQuestion.question}
              </h3>
            </div>

            {/* Options List */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedAnswer === idx;
                const isCorrect = idx === currentQuestion.correctAnswerIndex;
                let optionStyle = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-blue-400';

                if (showExplanation) {
                  if (isCorrect) {
                    optionStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                  } else if (isSelected && !isCorrect) {
                    optionStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                  }
                } else if (isSelected) {
                  optionStyle = 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-100';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    disabled={showExplanation}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 transition-all flex items-start gap-3 cursor-pointer ${optionStyle}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-xs sm:text-sm font-medium flex-1">{option}</span>
                    {showExplanation && isCorrect && (
                      <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                    )}
                    {showExplanation && isSelected && !isCorrect && (
                      <XCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation Box */}
            {showExplanation && (
              <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 text-xs text-blue-900 dark:text-blue-200 space-y-1 animate-fadeIn">
                <span className="font-bold flex items-center gap-1 text-blue-700 dark:text-blue-300">
                  <Sparkles size={14} /> Explanation:
                </span>
                <p>{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Navigation button */}
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleNext}
                disabled={!isAnswered}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {currentQuestionIndex < quizData.questions.length - 1 ? 'Next Question' : 'View Results'}
                </span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        ) : (
          /* Results Summary View */
          <div className="text-center space-y-6 py-4">
            <div
              className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center shadow-lg ${
                passed
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 shadow-emerald-500/20'
                  : 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 shadow-amber-500/20'
              }`}
            >
              {passed ? <Award size={40} /> : <RotateCcw size={36} />}
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {passed ? 'Quiz Passed with Flying Colors!' : 'Keep Learning & Try Again!'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                You scored <span className="font-bold text-blue-600 dark:text-blue-400">{correctTotal}</span> out of{' '}
                {quizData.questions.length} ({finalPercentage}%)
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
              {passed ? (
                <p>
                  🎉 Excellent work! You’ve mastered the core fundamentals for <strong>{episode.title}</strong>. Your academic synergy score has been boosted.
                </p>
              ) : (
                <p>
                  Review the video module or read through the text summary tab before attempting again to score 80%+.
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleRestart}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw size={14} />
                <span>Retake Quiz</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue Course</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
