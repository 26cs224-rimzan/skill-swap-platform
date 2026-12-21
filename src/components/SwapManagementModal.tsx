import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { SwapRequest, User } from '../types';
import { UserAvatar } from './UserAvatar';
import {
  X,
  ArrowRightLeft,
  CheckCircle2,
  Clock,
  Video,
  Check,
  XCircle,
  MessageSquare,
  Star,
  ExternalLink,
  Calendar,
  Sparkles,
  BookOpen,
  Send,
} from 'lucide-react';

interface SwapManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  swapRequests: SwapRequest[];
  onAcceptSwap: (swapId: string) => void;
  onDeclineSwap: (swapId: string) => void;
  onCompleteSwap: (swapId: string, rating: number, review: string) => void;
  onOpenStudyRoom: (swap: SwapRequest) => void;
}

export const SwapManagementModal: React.FC<SwapManagementModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  swapRequests,
  onAcceptSwap,
  onDeclineSwap,
  onCompleteSwap,
  onOpenStudyRoom,
}) => {
  const [activeTab, setActiveTab] = useState<'received' | 'sent' | 'completed'>('received');
  const [reviewingSwapId, setReviewingSwapId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  if (!isOpen) return null;

  const receivedSwaps = swapRequests.filter(
    (req) => req.receiverId === currentUser.id && req.status !== 'completed'
  );
  const sentSwaps = swapRequests.filter(
    (req) => req.requesterId === currentUser.id && req.status !== 'completed'
  );
  const completedSwaps = swapRequests.filter(
    (req) => (req.receiverId === currentUser.id || req.requesterId === currentUser.id) && req.status === 'completed'
  );

  const handleFinishReview = (swapId: string) => {
    onCompleteSwap(swapId, reviewRating, reviewText || 'Great peer exchange session! Highly recommend.');
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#10B981', '#0066FF', '#F59E0B'],
    });
    setReviewingSwapId(null);
    setReviewText('');
  };

  return (
    <div
      id="swap-management-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        id="swap-management-modal-content"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-3xl my-8 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="relative px-6 pt-6 pb-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <button
            id="swap-mgmt-close-btn"
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/15 backdrop-blur-md">
              <ArrowRightLeft size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif">
                Skill Swap Requests & Active Sessions
              </h2>
              <p className="text-xs text-blue-100">
                Track your incoming proposals, active barter calls, and completed study credits
              </p>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex items-center gap-2 mt-4 p-1 bg-black/20 rounded-xl backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setActiveTab('received')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'received'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Incoming Proposals ({receivedSwaps.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('sent')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'sent'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Sent by You ({sentSwaps.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('completed')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'completed'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Completed ({completedSwaps.length})
            </button>
          </div>
        </div>

        {/* Swaps List Container */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
          {/* TAB 1: RECEIVED SWAPS */}
          {activeTab === 'received' && (
            <div className="space-y-3">
              {receivedSwaps.length === 0 ? (
                <div className="text-center py-10">
                  <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-500 mx-auto flex items-center justify-center mb-2">
                    <ArrowRightLeft size={20} />
                  </div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    No pending incoming proposals right now
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    When other students request to learn from you, their proposals will show up here!
                  </p>
                </div>
              ) : (
                receivedSwaps.map((swap) => (
                  <div
                    key={swap.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <UserAvatar
                          name={swap.requesterName}
                          size="lg"
                          shape="rounded-full"
                          className="ring-2 ring-blue-500"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                              {swap.requesterName}
                            </h4>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              swap.status === 'accepted'
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                            }`}>
                              {swap.status === 'accepted' ? 'Accepted' : 'Pending Review'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {swap.requesterField} • {swap.createdAt}
                          </p>
                        </div>
                      </div>

                      <div className="text-right text-xs text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1 justify-end font-medium text-slate-700 dark:text-slate-300">
                          <Calendar size={12} />
                          <span>{swap.proposedDate}</span>
                        </span>
                        <span className="text-[11px]">{swap.durationMinutes} mins • {swap.sessionType}</span>
                      </div>
                    </div>

                    {/* Barter Exchange Details Pill */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/60 text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 block">
                          They Teach You:
                        </span>
                        <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {swap.skillOffered}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 block">
                          You Teach Them:
                        </span>
                        <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {swap.skillRequested}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-100/60 dark:bg-slate-800/40 p-2.5 rounded-xl italic">
                      "{swap.message}"
                    </p>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700/60">
                      {swap.status === 'pending' ? (
                        <div className="flex items-center gap-2 w-full justify-end">
                          <button
                            type="button"
                            onClick={() => onDeclineSwap(swap.id)}
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                          >
                            Decline
                          </button>
                          <button
                            type="button"
                            onClick={() => onAcceptSwap(swap.id)}
                            className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <Check size={14} />
                            <span>Accept Swap Proposal</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between w-full">
                          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                            <CheckCircle2 size={14} />
                            <span>Proposal Confirmed & Scheduled</span>
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenStudyRoom(swap)}
                              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                            >
                              <Video size={13} />
                              <span>Enter Live Study Room</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setReviewingSwapId(swap.id)}
                              className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                            >
                              Complete & Review
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 2: SENT SWAPS */}
          {activeTab === 'sent' && (
            <div className="space-y-3">
              {sentSwaps.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    You haven't proposed any skill swaps yet
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Browse the peer directory and click "Swap Skills" on any student card!
                  </p>
                </div>
              ) : (
                sentSwaps.map((swap) => (
                  <div
                    key={swap.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <UserAvatar
                          name={swap.receiverName}
                          size="lg"
                          shape="rounded-full"
                          className="ring-2 ring-emerald-500"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                              To: {swap.receiverName}
                            </h4>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              swap.status === 'accepted'
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                            }`}>
                              {swap.status === 'accepted' ? 'Accepted by Peer' : 'Pending Response'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {swap.receiverField} • Sent {swap.createdAt}
                          </p>
                        </div>
                      </div>

                      <div className="text-right text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-slate-700 dark:text-slate-300 block">
                          {swap.proposedDate}
                        </span>
                        <span className="text-[11px]">{swap.durationMinutes} mins • {swap.sessionType}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/60 text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 block">
                          You Offer:
                        </span>
                        <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {swap.skillOffered}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 block">
                          You Learn:
                        </span>
                        <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {swap.skillRequested}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700/60">
                      {swap.status === 'accepted' ? (
                        <div className="flex items-center justify-between w-full">
                          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                            <CheckCircle2 size={14} />
                            <span>Accepted! Ready to study</span>
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenStudyRoom(swap)}
                              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                            >
                              <Video size={13} />
                              <span>Join Study Room</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setReviewingSwapId(swap.id)}
                              className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                            >
                              Mark Completed
                            </button>
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500 italic">
                          Awaiting {swap.receiverName.split(' ')[0]}'s confirmation
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 3: COMPLETED SWAPS */}
          {activeTab === 'completed' && (
            <div className="space-y-3">
              {completedSwaps.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    No completed swaps yet
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Complete your live study exchanges to build your verified academic skill transcript!
                  </p>
                </div>
              ) : (
                completedSwaps.map((swap) => (
                  <div
                    key={swap.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                          <CheckCircle2 size={11} />
                          <span>Successfully Swapped</span>
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {swap.requesterName} ⇄ {swap.receiverName}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                        +2 Skill Credits Added
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/60 text-xs">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        Exchanged: <span className="text-blue-600 dark:text-blue-400">{swap.skillOffered}</span> for <span className="text-emerald-600 dark:text-emerald-400">{swap.skillRequested}</span>
                      </p>
                      {swap.reviewGivenByRequester && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 italic">
                          Feedback: "{swap.reviewGivenByRequester}"
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Inline Review Modal Drawer */}
          {reviewingSwapId && (
            <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 animate-in fade-in">
              <h4 className="text-xs font-bold text-blue-900 dark:text-blue-200 mb-2 flex items-center gap-1.5">
                <Star size={14} className="text-amber-500" />
                <span>Rate & Endorse Peer Skill Swap</span>
              </h4>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-700 dark:text-slate-300">Rating:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          size={18}
                          className={`${
                            star <= reviewRating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={2}
                  placeholder="Share a short review of what you learned from your peer..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReviewingSwapId(null)}
                    className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:underline"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFinishReview(reviewingSwapId)}
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
                  >
                    Submit Review & Finish Swap
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
