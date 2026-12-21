import React from 'react';
import { User } from '../types';
import {
  Coins,
  X,
  TrendingDown,
  TrendingUp,
  Sparkles,
  UploadCloud,
  ArrowRightLeft,
  GraduationCap,
  Tv,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

interface CreditWalletModalProps {
  currentUser: User;
  isOpen: boolean;
  onClose: () => void;
  onOpenUpload: () => void;
  onOpenSwapDirectory?: () => void;
}

export const CreditWalletModal: React.FC<CreditWalletModalProps> = ({
  currentUser,
  isOpen,
  onClose,
  onOpenUpload,
  onOpenSwapDirectory,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="credit-wallet-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="credit-wallet-modal-card"
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-indigo-500/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-400 text-white flex items-center justify-center shadow-lg shadow-amber-500/30">
              <Coins size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Skill Swap Credit Wallet
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                  Active
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Earn credits through teaching & creating. Spend on video modules & mentorship.
              </p>
            </div>
          </div>

          <button
            id="close-wallet-modal-btn"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Balance Card & Quick Earning Actions */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Big Balance Showcase */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 text-white shadow-xl shadow-amber-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-100">
                  Available Learning Balance
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl sm:text-5xl font-black font-serif tracking-tight">
                    {currentUser.creditBalance}
                  </span>
                  <span className="text-lg font-bold text-amber-100">Credits</span>
                </div>
                <p className="text-xs text-amber-100/90 mt-1">
                  Default grant of 15 credits included for all active students.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <button
                  id="wallet-create-content-action-btn"
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenUpload();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white text-amber-900 hover:bg-amber-50 text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <UploadCloud size={16} className="text-amber-600" />
                  <span>Upload & Earn +1</span>
                </button>

                <button
                  id="wallet-swap-action-btn"
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSwapDirectory?.();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-amber-700/80 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold border border-amber-400/40 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowRightLeft size={16} />
                  <span>Swap Peer Skill (+2)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Credit Economy Rules */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-xs">
                <Tv size={16} />
                <span>Watch Video Module</span>
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white mt-1">-1 Credit</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Deducted once per video track episode unlocked.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                <UploadCloud size={16} />
                <span>Create/Upload Content</span>
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white mt-1">+1 Credit</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Awarded instantly for study notes or cheatsheets.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs">
                <GraduationCap size={16} />
                <span>Complete Peer Barter</span>
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white mt-1">+2 Credits</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Earn bonus credits when teaching a fellow classmate.
              </p>
            </div>
          </div>

          {/* Transaction Ledger */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>Recent Transactions</span>
                <span className="text-[11px] font-normal text-slate-400">
                  ({currentUser.creditHistory?.length || 0} entries)
                </span>
              </h3>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {currentUser.creditHistory && currentUser.creditHistory.length > 0 ? (
                currentUser.creditHistory.map((tx) => {
                  const isPositive = tx.amount > 0;
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold ${
                            isPositive
                              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                              : 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">
                            {tx.description}
                          </p>
                          <p className="text-[10px] text-slate-400">{tx.timestamp}</p>
                        </div>
                      </div>

                      <div
                        className={`font-mono font-bold text-sm ${
                          isPositive
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {isPositive ? `+${tx.amount}` : tx.amount}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-6 text-slate-400 text-xs">
                  No credit transactions recorded yet.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <CheckCircle2 size={13} className="text-emerald-500" />
            Automatic balance sync enabled
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold cursor-pointer transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
