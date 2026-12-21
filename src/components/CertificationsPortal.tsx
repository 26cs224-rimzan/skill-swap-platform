import React, { useState } from 'react';
import { CourseTrack, User } from '../types';
import { COURSE_TRACKS } from '../data/courseTracks';
import { EarnedCertificate } from '../data/courseQuizzes';
import { FinalExamModal } from './FinalExamModal';
import { CertificateView } from './CertificateView';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  BookOpen,
  Calendar,
  Download,
  GraduationCap,
  Tv,
  FileCheck,
  Zap,
} from 'lucide-react';

interface CertificationsPortalProps {
  currentUser: User | null;
  earnedCertificates: EarnedCertificate[];
  onCertificateEarned: (cert: EarnedCertificate) => void;
  onOpenAuth: () => void;
}

export const CertificationsPortal: React.FC<CertificationsPortalProps> = ({
  currentUser,
  earnedCertificates,
  onCertificateEarned,
  onOpenAuth,
}) => {
  const [selectedCourseForExam, setSelectedCourseForExam] = useState<CourseTrack | null>(null);
  const [viewingCertificate, setViewingCertificate] = useState<EarnedCertificate | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'available' | 'earned'>('available');

  const handleStartExam = (course: CourseTrack) => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    setSelectedCourseForExam(course);
  };

  return (
    <div id="certifications-portal" className="space-y-8 animate-fadeIn">
      {/* Hero Spotlight */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-emerald-500/30 shadow-[0_0_25px_rgba(16,185,129,0.1)]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <Award size={14} className="text-emerald-400" />
              <span>Academic Certification & Mastery Exams</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
              Earn Verified E-Certificates for Your Portfolio
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Take comprehensive 10-question final exams across all 12 language tracks. Score 70%+ to instantly generate a high-resolution, peer-verified E-Certificate with your name, age, major, and unique credential ID.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-md flex items-center gap-4 shrink-0">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold border border-emerald-500/30">
              <ShieldCheck size={24} />
            </div>
            <div>
              <span className="text-xs text-zinc-400 block font-medium">Your Credentials</span>
              <span className="text-lg font-black text-white">
                {earnedCertificates.length} Earned
              </span>
            </div>
          </div>
        </div>

        {/* Sub Navigation */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-zinc-800">
          <button
            type="button"
            onClick={() => setActiveSubTab('available')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'available'
                ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
            }`}
          >
            Available Final Exams (12)
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('earned')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'earned'
                ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
            }`}
          >
            <span>My Earned Certificates</span>
            <span className="px-1.5 py-0.2 rounded-full bg-emerald-950 text-emerald-300 text-[10px] font-mono border border-emerald-500/40">
              {earnedCertificates.length}
            </span>
          </button>
        </div>
      </div>

      {/* TAB 1: Available Final Exams */}
      {activeSubTab === 'available' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-bold font-display text-white">
              Language Track Final Exams
            </h3>
            <span className="text-xs text-zinc-400">10 Questions • 10 Mins • 70% Pass Mark</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COURSE_TRACKS.map((course) => {
              const alreadyEarned = earnedCertificates.some(
                (c) => c.trackId === course.id || c.trackTitle.includes(course.title)
              );

              return (
                <div
                  key={course.id}
                  className="p-5 rounded-3xl bg-zinc-950 border border-zinc-800 hover:border-emerald-500/50 shadow-md hover:shadow-[0_0_20px_rgba(16,185,129,0.12)] transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-base font-black shadow-md border border-white/10"
                        style={{ background: course.bgGradient }}
                      >
                        {course.title.substring(0, 3)}
                      </div>

                      {alreadyEarned ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center gap-1 border border-emerald-500/40">
                          <CheckCircle2 size={12} /> Certified
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-bold">
                          10 Questions
                        </span>
                      )}
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-white">{course.title} Final Exam</h4>
                      <p className="text-xs text-zinc-400 mt-0.5 line-clamp-2">
                        {course.tagline}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-400 space-y-1">
                      <div className="flex items-center justify-between">
                        <span>Format:</span>
                        <span className="font-semibold text-zinc-200">Multiple Choice</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Passing Threshold:</span>
                        <span className="font-semibold text-emerald-400">70% Score</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Credential:</span>
                        <span className="font-semibold text-teal-400">Digital E-Certificate</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStartExam(course)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-black text-xs font-bold shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Award size={15} />
                    <span>{alreadyEarned ? 'Retake Exam / Upgrade Honors' : 'Start Final Exam'}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Earned Certificates Gallery */}
      {activeSubTab === 'earned' && (
        <div className="space-y-6">
          {earnedCertificates.length === 0 ? (
            <div className="p-12 text-center bg-zinc-950 rounded-3xl border border-zinc-800 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
                <Award size={32} />
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h3 className="text-base font-bold text-white">No Certificates Earned Yet</h3>
                <p className="text-xs text-zinc-400">
                  Select any of the 12 language tracks above, complete the 10-question final exam, and score 70%+ to generate your verified certificate.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSubTab('available')}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-colors cursor-pointer shadow-md shadow-emerald-500/20"
              >
                Explore Available Exams
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {earnedCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 rounded-3xl bg-zinc-950 text-white border-2 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.15)] space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                        {cert.grade} • {cert.scorePercentage}%
                      </span>
                      <Award className="text-emerald-400" size={20} />
                    </div>

                    <div>
                      <h4 className="text-base font-bold font-display text-white">{cert.trackTitle}</h4>
                      <p className="text-xs text-zinc-400 mt-0.5">{cert.studentName}</p>
                    </div>

                    <div className="text-[11px] text-zinc-400 space-y-0.5 font-mono">
                      <p>Issued: {cert.issuedAt}</p>
                      <p>ID: {cert.verificationCode}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setViewingCertificate(cert)}
                    className="w-full py-2 rounded-xl bg-zinc-900 hover:bg-emerald-500 hover:text-black border border-zinc-800 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download size={14} />
                    <span>View & Download Certificate</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Final Exam Active Modal */}
      {selectedCourseForExam && (
        <FinalExamModal
          isOpen={Boolean(selectedCourseForExam)}
          onClose={() => setSelectedCourseForExam(null)}
          course={selectedCourseForExam}
          currentUser={currentUser}
          onCertificateEarned={(cert) => {
            onCertificateEarned(cert);
          }}
        />
      )}

      {/* Certificate Viewer Modal */}
      {viewingCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[92vh] overflow-y-auto">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setViewingCertificate(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
              >
                Close
              </button>
            </div>
            <CertificateView certificate={viewingCertificate} onClose={() => setViewingCertificate(null)} />
          </div>
        </div>
      )}
    </div>
  );
};
