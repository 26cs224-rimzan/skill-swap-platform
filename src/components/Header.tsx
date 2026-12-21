import React, { useState } from 'react';
import { User, SwapRequest } from '../types';
import { SkillSwapLogo } from './SkillSwapLogo';
import { UserAvatar } from './UserAvatar';
import {
  Sun,
  Moon,
  GraduationCap,
  Sparkles,
  ArrowRightLeft,
  Bell,
  LogOut,
  ChevronDown,
  UserCheck,
  Search,
  Play,
  Award,
  BookOpen,
  Coins,
  UploadCloud,
  Layers,
  Palette,
} from 'lucide-react';

interface HeaderProps {
  currentUser: User | null;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenThemeSelector?: () => void;
  activeThemeName?: string;
  onOpenAcademicProgress: () => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onOpenSwapRequests: () => void;
  onReplaySplash: () => void;
  onSelectUser: (user: User) => void;
  onSignOut: () => void;
  mockUsers: User[];
  swapRequests: SwapRequest[];
  onOpenEditProfile: () => void;
  onOpenWallet: () => void;
  onOpenUpload: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  isDarkMode,
  onToggleTheme,
  onOpenThemeSelector,
  activeThemeName,
  onOpenAcademicProgress,
  onOpenAuth,
  onOpenSwapRequests,
  onReplaySplash,
  onSelectUser,
  onSignOut,
  mockUsers,
  swapRequests,
  onOpenEditProfile,
  onOpenWallet,
  onOpenUpload,
}) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [mockSwitcherOpen, setMockSwitcherOpen] = useState(false);

  const pendingRequestsCount = swapRequests.filter(
    (req) => req.receiverId === currentUser?.id && req.status === 'pending'
  ).length;

  return (
    <header
      id="app-header"
      className="sticky top-0 z-40 w-full border-b border-emerald-500/20 bg-black/95 backdrop-blur-md transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand Logo & Title */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            onClick={onReplaySplash}
            className="group flex items-center gap-2.5 cursor-pointer"
            title="Click to replay cinematic intro"
          >
            <SkillSwapLogo size={40} showTagline={false} glow={true} className="transition-transform group-hover:scale-105" />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-bold tracking-tight font-serif bg-gradient-to-r from-emerald-400 via-green-300 to-teal-200 bg-clip-text text-transparent">
                  SKILL SWAP
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-emerald-950/80 text-emerald-400 border border-emerald-500/40">
                  Student P2P
                </span>
              </div>
              <span className="hidden md:inline-block text-[11px] font-medium text-emerald-400/80 -mt-0.5">
                Peer Learning & Credit Exchange
              </span>
            </div>
          </div>
        </div>

        {/* Center/Right: Student Profile Header Info & Credit System */}
        {currentUser ? (
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Student Info Pill (Name + Field of Study) */}
            <div
              id="header-student-profile-pill"
              onClick={onOpenEditProfile}
              className="hidden md:flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-zinc-900/90 border border-emerald-500/30 hover:border-emerald-400 transition-all cursor-pointer group shadow-sm"
              title="Click to view & edit your student profile"
            >
              <UserAvatar
                name={currentUser.name}
                size="sm"
                shape="rounded-full"
                showStatus={true}
                status="online"
                className="ring-2 ring-emerald-500/60 shadow-sm"
              />

              <div className="text-left max-w-[110px] lg:max-w-[160px]">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
                    {currentUser.name}
                  </span>
                  {currentUser.verifiedStudent && (
                    <UserCheck size={12} className="text-emerald-400 shrink-0" title="Verified University Student" />
                  )}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-zinc-400 truncate">
                  <BookOpen size={10} className="shrink-0 text-emerald-400" />
                  <span className="truncate">{currentUser.fieldOfStudy}</span>
                </div>
              </div>
            </div>

            {/* Live Credit Wallet Pill */}
            <button
              id="header-credit-wallet-btn"
              type="button"
              onClick={onOpenWallet}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/50 text-emerald-300 transition-all cursor-pointer shadow-sm group"
              title="Click to view Credit Balance & Transaction History"
            >
              <Coins size={15} className="text-emerald-400 group-hover:rotate-12 transition-transform" />
              <div className="flex items-baseline gap-1">
                <span className="text-xs sm:text-sm font-black font-mono text-white">
                  {currentUser.creditBalance}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  Credits
                </span>
              </div>
            </button>

            {/* Quick Upload Resource Action (+1 Credit) */}
            <button
              id="header-upload-content-btn"
              type="button"
              onClick={onOpenUpload}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-900/30 hover:bg-emerald-800/40 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition-all cursor-pointer shadow-sm"
              title="Upload study materials to earn +1 Credit instantly"
            >
              <UploadCloud size={14} className="text-emerald-400" />
              <span>Upload (+1)</span>
            </button>

            {/* Swap Requests Notification Bell / Button */}
            <button
              id="header-swap-requests-btn"
              type="button"
              onClick={onOpenSwapRequests}
              className="relative p-2 sm:p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/40 text-emerald-300 transition-colors cursor-pointer"
              title="View Swap Requests & Active Exchanges"
            >
              <ArrowRightLeft size={15} />
              {pendingRequestsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-black text-[10px] font-black flex items-center justify-center animate-bounce">
                  {pendingRequestsCount}
                </span>
              )}
            </button>

            {/* Visual Aesthetic / Themes Palette Button */}
            {onOpenThemeSelector && (
              <button
                id="header-theme-selector-btn"
                type="button"
                onClick={onOpenThemeSelector}
                className="flex items-center gap-1.5 px-2.5 py-1.5 sm:py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition-all cursor-pointer shadow-sm"
                title="Customize Visual Aesthetic & Theme Colorway"
              >
                <Palette size={15} className="text-emerald-400 animate-pulse" />
                <span className="hidden xl:inline">{activeThemeName || 'Themes'}</span>
              </button>
            )}

            {/* Light / Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              type="button"
              onClick={onToggleTheme}
              className="p-2 sm:p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/40 text-emerald-400 transition-colors cursor-pointer"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? (
                <Sun size={16} className="text-emerald-400 transition-transform hover:rotate-45" />
              ) : (
                <Moon size={16} className="text-emerald-400 transition-transform hover:-rotate-12" />
              )}
            </button>

            {/* Profile Dropdown / Sign Out */}
            <div className="relative">
              <button
                id="header-user-menu-btn"
                type="button"
                onClick={() => {
                  setProfileDropdownOpen(!profileDropdownOpen);
                  setMockSwitcherOpen(false);
                }}
                className="p-1.5 sm:p-2 rounded-xl text-zinc-400 hover:text-emerald-400 hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <ChevronDown size={16} />
              </button>

              {profileDropdownOpen && (
                <div
                  id="profile-dropdown-menu"
                  className="absolute right-0 mt-2 w-56 p-2 bg-zinc-950 rounded-2xl shadow-2xl border border-emerald-500/30 z-50"
                >
                  <div className="px-3 py-2 border-b border-zinc-800 mb-1">
                    <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
                    <p className="text-[11px] text-zinc-400 truncate">{currentUser.email}</p>
                    <p className="text-[10px] text-emerald-400 mt-0.5">{currentUser.university}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onOpenWallet();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded-xl text-zinc-200 hover:bg-zinc-900 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <Coins size={14} className="text-emerald-400" />
                    <span>Credit Wallet ({currentUser.creditBalance} credits)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onOpenUpload();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded-xl text-zinc-200 hover:bg-zinc-900 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <UploadCloud size={14} className="text-emerald-400" />
                    <span>Upload Study Resource (+1)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onOpenEditProfile();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded-xl text-zinc-200 hover:bg-zinc-900 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <BookOpen size={14} className="text-emerald-400" />
                    <span>My Profile & Skills</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onOpenAcademicProgress();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded-xl text-zinc-200 hover:bg-zinc-900 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <Award size={14} className="text-emerald-400" />
                    <span>Academic Progress</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onReplaySplash();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded-xl text-zinc-200 hover:bg-zinc-900 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <Play size={14} className="text-emerald-400" />
                    <span>Replay Cinematic Splash</span>
                  </button>

                  <div className="my-1 border-t border-zinc-800" />

                  <button
                    type="button"
                    onClick={() => {
                      onSignOut();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded-xl text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer font-medium"
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Logged out state */
          <div className="flex items-center gap-2">
            {onOpenThemeSelector && (
              <button
                id="header-theme-selector-loggedout"
                type="button"
                onClick={onOpenThemeSelector}
                className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-emerald-500/30 text-emerald-400 transition-colors cursor-pointer"
                title="Customize Visual Theme"
              >
                <Palette size={16} />
              </button>
            )}

            <button
              id="header-theme-toggle-loggedout"
              type="button"
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/40 text-emerald-400 transition-colors cursor-pointer"
            >
              {isDarkMode ? <Sun size={17} className="text-emerald-400" /> : <Moon size={17} />}
            </button>

            <button
              id="header-signin-btn"
              type="button"
              onClick={() => onOpenAuth('signin')}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-zinc-200 hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              Sign In
            </button>

            <button
              id="header-signup-btn"
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

