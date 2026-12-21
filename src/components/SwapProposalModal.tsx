import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { User, SwapRequest } from '../types';
import { UserAvatar } from './UserAvatar';
import {
  X,
  ArrowRightLeft,
  Calendar,
  Clock,
  Video,
  Send,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';

interface SwapProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetStudent: User | null;
  currentUser: User;
  onSubmitProposal: (proposal: SwapRequest) => void;
}

export const SwapProposalModal: React.FC<SwapProposalModalProps> = ({
  isOpen,
  onClose,
  targetStudent,
  currentUser,
  onSubmitProposal,
}) => {
  if (!isOpen || !targetStudent) return null;

  const defaultOffered = currentUser.skillsOffered[0]?.name || 'Python & Coding';
  const defaultRequested = targetStudent.skillsOffered[0]?.name || 'Figma Design';

  const [skillOffered, setSkillOffered] = useState(defaultOffered);
  const [customOffer, setCustomOffer] = useState('');
  const [skillRequested, setSkillRequested] = useState(defaultRequested);
  const [customRequest, setCustomRequest] = useState('');
  const [sessionType, setSessionType] = useState<SwapRequest['sessionType']>('1-on-1 Video Call');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [proposedDate, setProposedDate] = useState('Tomorrow at 5:00 PM');
  const [message, setMessage] = useState(
    `Hey ${targetStudent.name.split(' ')[0]}, I saw you're proficient in ${defaultRequested}! I'd love to exchange skills—I can teach you ${defaultOffered} or help with your current coursework.`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalOffered = customOffer.trim() || skillOffered;
    const finalRequested = customRequest.trim() || skillRequested;

    const newRequest: SwapRequest = {
      id: `swap-${Date.now()}`,
      requesterId: currentUser.id,
      requesterName: currentUser.name,
      requesterAvatar: currentUser.avatarUrl,
      requesterField: currentUser.fieldOfStudy,
      receiverId: targetStudent.id,
      receiverName: targetStudent.name,
      receiverAvatar: targetStudent.avatarUrl,
      receiverField: targetStudent.fieldOfStudy,
      skillOffered: finalOffered,
      skillRequested: finalRequested,
      status: 'pending',
      sessionType,
      durationMinutes,
      proposedDate,
      message,
      createdAt: 'Just now',
      meetingLink: `https://skillswap.meet/room-${currentUser.name.toLowerCase().replace(/\s+/g, '')}-${Date.now().toString().slice(-4)}`,
    };

    onSubmitProposal(newRequest);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#0066FF', '#10B981', '#6366F1'],
    });
    onClose();
  };

  return (
    <div
      id="swap-proposal-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        id="swap-proposal-modal-content"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-xl my-8 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="relative px-6 pt-6 pb-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <button
            id="proposal-modal-close-btn"
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/15 backdrop-blur-md">
              <ArrowRightLeft size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-serif">
                Propose Skill Swap
              </h2>
              <p className="text-xs text-blue-100">
                1-for-1 Equal Knowledge Exchange with {targetStudent.name}
              </p>
            </div>
          </div>
        </div>

        {/* Visual Barter Connection Cards */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
            {/* You (Requester) */}
            <div className="flex items-center gap-2.5">
              <UserAvatar
                name={currentUser.name}
                size="md"
                shape="rounded-full"
                className="ring-2 ring-blue-500"
              />
              <div className="overflow-hidden">
                <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 block">
                  You (Offer)
                </span>
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {currentUser.name}
                </p>
              </div>
            </div>

            {/* Target Student */}
            <div className="flex items-center gap-2.5 justify-end text-right">
              <div className="overflow-hidden">
                <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 block">
                  Peer (Teach)
                </span>
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {targetStudent.name}
                </p>
              </div>
              <UserAvatar
                name={targetStudent.name}
                size="md"
                shape="rounded-full"
                className="ring-2 ring-emerald-500"
              />
            </div>
          </div>

          <form id="proposal-form" onSubmit={handleSubmit} className="space-y-4">
            {/* Barter Pair Pickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Skill You Offer */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  1. Skill You Will Teach:
                </label>
                <select
                  id="proposal-skill-offered-select"
                  value={skillOffered}
                  onChange={(e) => {
                    setSkillOffered(e.target.value);
                    if (e.target.value !== 'custom') setCustomOffer('');
                  }}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {currentUser.skillsOffered.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} ({s.level})
                    </option>
                  ))}
                  <option value="custom">+ Propose Custom Topic / Skill</option>
                </select>

                {skillOffered === 'custom' && (
                  <input
                    type="text"
                    placeholder="Enter custom skill..."
                    value={customOffer}
                    onChange={(e) => setCustomOffer(e.target.value)}
                    className="mt-1.5 w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                )}
              </div>

              {/* Skill You Want from Peer */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  2. Skill You Want to Learn:
                </label>
                <select
                  id="proposal-skill-requested-select"
                  value={skillRequested}
                  onChange={(e) => {
                    setSkillRequested(e.target.value);
                    if (e.target.value !== 'custom') setCustomRequest('');
                  }}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {targetStudent.skillsOffered.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} ({s.level})
                    </option>
                  ))}
                  <option value="custom">+ Request Custom Topic</option>
                </select>

                {skillRequested === 'custom' && (
                  <input
                    type="text"
                    placeholder="Enter custom request..."
                    value={customRequest}
                    onChange={(e) => setCustomRequest(e.target.value)}
                    className="mt-1.5 w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                )}
              </div>
            </div>

            {/* Session Type & Duration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Session Format
                </label>
                <select
                  id="proposal-session-type"
                  value={sessionType}
                  onChange={(e) => setSessionType(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="1-on-1 Video Call">1-on-1 Video Call</option>
                  <option value="In-Person Campus Meet">In-Person Campus Meet</option>
                  <option value="Code/Project Review">Code/Project Review</option>
                  <option value="Async Study Notes">Async Study Notes</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Duration
                </label>
                <div className="flex items-center gap-1.5">
                  {[30, 45, 60, 90].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setDurationMinutes(mins)}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                        durationMinutes === mins
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Proposed Date / Time */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Suggested Date / Time
              </label>
              <div className="relative">
                <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="proposal-date-input"
                  type="text"
                  required
                  placeholder="e.g. Wednesday at 4:30 PM"
                  value={proposedDate}
                  onChange={(e) => setProposedDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Barter Message Note */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Barter Message & Study Goals
              </label>
              <textarea
                id="proposal-message-input"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Submit */}
            <button
              id="send-proposal-btn"
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send size={16} />
              <span>Send Skill Swap Proposal</span>
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
