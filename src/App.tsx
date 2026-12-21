import React, { useState, useEffect, useMemo } from 'react';
import { User, SwapRequest, SkillCategory, CourseTrack, CourseEpisode, UploadedContent } from './types';
import { INITIAL_MOCK_USERS, INITIAL_SWAP_REQUESTS } from './data/mockUsers';
import { COURSE_TRACKS } from './data/courseTracks';
import { INITIAL_COMMUNITY_CONTENT } from './data/communityContent';
import { EarnedCertificate } from './data/courseQuizzes';
import { THEME_OPTIONS, ThemeId } from './data/themes';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { HeroAndFilter } from './components/HeroAndFilter';
import { StudentCard } from './components/StudentCard';
import { StudentProfileModal } from './components/StudentProfileModal';
import { SwapProposalModal } from './components/SwapProposalModal';
import { SwapManagementModal } from './components/SwapManagementModal';
import { AcademicProgressModal } from './components/AcademicProgressModal';
import { LiveStudyRoomModal } from './components/LiveStudyRoomModal';
import { AuthModal } from './components/AuthModal';
import { SkillSwapLogo } from './components/SkillSwapLogo';
import { CourseCatalog } from './components/CourseCatalog';
import { TopRatedTutorsBanner } from './components/TopRatedTutorsBanner';
import { CoursePlayerModal } from './components/CoursePlayerModal';
import { CreditWalletModal } from './components/CreditWalletModal';
import { UploadContentModal } from './components/UploadContentModal';
import { CommunityNotesGallery } from './components/CommunityNotesGallery';
import { LiveSessionsPortal } from './components/LiveSessionsPortal';
import { CertificationsPortal } from './components/CertificationsPortal';
import { GuidelinesPortal } from './components/GuidelinesPortal';
import { AppFeedbackPortal } from './components/AppFeedbackPortal';
import { ThemeSelectorModal } from './components/ThemeSelectorModal';
import { MainScreenSuggestions } from './components/MainScreenSuggestions';
import {
  Sparkles,
  ArrowRightLeft,
  Users,
  Search,
  BookOpen,
  GraduationCap,
  Award,
  CheckCircle2,
  Plus,
  Coins,
  Tv,
  Layers,
  FileCode,
  Flame,
  Check,
  Video,
  Compass,
  MessageSquareHeart,
} from 'lucide-react';

export default function App() {
  // Splash Screen State (Netflix / JioHotstar cinematic intro)
  const [showSplash, setShowSplash] = useState(true);

  // Theme State (Dark / Light & Custom Visual Aesthetic)
  const [activeThemeId, setActiveThemeId] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('skillswap_active_theme');
    if (saved && THEME_OPTIONS.some((t) => t.id === saved)) {
      return saved as ThemeId;
    }
    return 'cyber-lapis';
  });

  const [themeModalOpen, setThemeModalOpen] = useState(false);

  // Active theme object
  const activeTheme = useMemo(() => {
    return THEME_OPTIONS.find((t) => t.id === activeThemeId) || THEME_OPTIONS[0];
  }, [activeThemeId]);

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('skillswap_theme');
    if (saved) return saved === 'dark';
    return true; // Default dark futuristic
  });

  // Users & State
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('skillswap_users');
    return saved ? JSON.parse(saved) : INITIAL_MOCK_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedId = localStorage.getItem('skillswap_current_user_id');
    const list = localStorage.getItem('skillswap_users')
      ? JSON.parse(localStorage.getItem('skillswap_users')!)
      : INITIAL_MOCK_USERS;
    const found = list.find((u: User) => u.id === savedId);
    return found || list[0]; // Default to Alex Rivera (CS & AI)
  });

  const [swapRequests, setSwapRequests] = useState<SwapRequest[]>(() => {
    const saved = localStorage.getItem('skillswap_requests');
    if (saved) return JSON.parse(saved);
    return INITIAL_SWAP_REQUESTS;
  });

  // Community Content State (Uploaded student notes & materials)
  const [communityContent, setCommunityContent] = useState<UploadedContent[]>(() => {
    const saved = localStorage.getItem('skillswap_community_content');
    return saved ? JSON.parse(saved) : INITIAL_COMMUNITY_CONTENT;
  });

  // Earned Certificates State
  const [earnedCertificates, setEarnedCertificates] = useState<EarnedCertificate[]>(() => {
    const saved = localStorage.getItem('skillswap_earned_certificates');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'cert-init-1',
        studentId: 'user-1',
        studentName: 'Alex Rivera',
        studentAge: 21,
        studentField: 'Computer Science & AI',
        studentUniversity: 'Stanford University',
        trackId: 'track-python',
        trackTitle: 'Python Mastery & Software Architecture',
        scorePercentage: 95,
        grade: 'Distinction',
        issuedAt: 'May 14, 2026',
        verificationCode: 'SS-CERT-PYT-9X42A1',
      },
    ];
  });

  // Navigation Tab State: 'courses' | 'live-sessions' | 'certifications' | 'guidelines' | 'feedback' | 'tutors' | 'notes'
  const [activeTab, setActiveTab] = useState<
    'courses' | 'live-sessions' | 'certifications' | 'guidelines' | 'feedback' | 'tutors' | 'notes'
  >('courses');

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [mutualMatchOnly, setMutualMatchOnly] = useState(false);

  // Course Player & Learning State
  const [activePlayingTrack, setActivePlayingTrack] = useState<CourseTrack | null>(null);
  const [activePlayingEpisode, setActivePlayingEpisode] = useState<CourseEpisode | null>(null);
  const [activePlayingLevel, setActivePlayingLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');

  // Credit & Upload Modals
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  // Other Modals State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signup');
  const [academicProgressOpen, setAcademicProgressOpen] = useState(false);
  const [swapManagementOpen, setSwapManagementOpen] = useState(false);
  const [selectedStudentForProfile, setSelectedStudentForProfile] = useState<User | null>(null);
  const [selectedStudentForProposal, setSelectedStudentForProposal] = useState<User | null>(null);
  const [activeLiveStudySwap, setActiveLiveStudySwap] = useState<SwapRequest | null>(null);

  // Sync dark mode class on <html> document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('skillswap_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('skillswap_theme', 'light');
    }
  }, [isDarkMode]);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('skillswap_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('skillswap_requests', JSON.stringify(swapRequests));
  }, [swapRequests]);

  useEffect(() => {
    localStorage.setItem('skillswap_community_content', JSON.stringify(communityContent));
  }, [communityContent]);

  useEffect(() => {
    localStorage.setItem('skillswap_earned_certificates', JSON.stringify(earnedCertificates));
  }, [earnedCertificates]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('skillswap_current_user_id', currentUser.id);
    }
  }, [currentUser]);

  const handleSelectTheme = (themeId: ThemeId) => {
    setActiveThemeId(themeId);
    localStorage.setItem('skillswap_active_theme', themeId);
    const target = THEME_OPTIONS.find((t) => t.id === themeId);
    if (target) {
      setIsDarkMode(target.isDark);
    }
  };

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (!next) {
        // Switched to Light mode: set arctic-frost
        setActiveThemeId('arctic-frost');
        localStorage.setItem('skillswap_active_theme', 'arctic-frost');
      } else {
        // Switched to Dark mode: if currently arctic-frost, switch to cyber-lapis
        if (activeThemeId === 'arctic-frost') {
          setActiveThemeId('cyber-lapis');
          localStorage.setItem('skillswap_active_theme', 'cyber-lapis');
        }
      }
      return next;
    });
  };

  // Auth actions
  const handleLoginSuccess = (user: User) => {
    setUsers((prev) => {
      const exists = prev.some((u) => u.id === user.id);
      if (!exists) return [user, ...prev];
      return prev.map((u) => (u.id === user.id ? user : u));
    });
    setCurrentUser(user);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    localStorage.removeItem('skillswap_current_user_id');
  };

  const handleUpdateUser = (updated: User) => {
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    if (currentUser?.id === updated.id) {
      setCurrentUser(updated);
    }
    if (selectedStudentForProfile?.id === updated.id) {
      setSelectedStudentForProfile(updated);
    }
  };

  // ================= CREDIT & LEARNING ENGINE =================
  // 1. Deduct 1 credit point whenever a user watches an episode module
  const handleUnlockEpisode = (episodeId: string, creditCost: number = 1): boolean => {
    if (!currentUser) {
      setAuthModalMode('signin');
      setAuthModalOpen(true);
      return false;
    }

    const alreadyUnlocked = (currentUser.unlockedEpisodeIds || []).includes(episodeId);
    if (alreadyUnlocked) {
      return true;
    }

    if (currentUser.creditBalance < creditCost) {
      setWalletModalOpen(true);
      return false;
    }

    const newBalance = currentUser.creditBalance - creditCost;
    const newTransaction = {
      id: `tx-watch-${Date.now()}`,
      userId: currentUser.id,
      type: 'watch_video' as const,
      amount: -creditCost,
      description: `Watched/Unlocked Video Module (-${creditCost} Credit)`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      relatedId: episodeId,
    };

    const updatedUser: User = {
      ...currentUser,
      creditBalance: newBalance,
      creditHistory: [newTransaction, ...(currentUser.creditHistory || [])],
      unlockedEpisodeIds: [...(currentUser.unlockedEpisodeIds || []), episodeId],
      watchedEpisodeIds: [...(currentUser.watchedEpisodeIds || []), episodeId],
    };

    handleUpdateUser(updatedUser);
    return true;
  };

  // Mark episode complete & update watched array
  const handleCompleteEpisode = (episodeId: string) => {
    if (!currentUser) return;
    if (!(currentUser.watchedEpisodeIds || []).includes(episodeId)) {
      const updatedUser: User = {
        ...currentUser,
        watchedEpisodeIds: [...(currentUser.watchedEpisodeIds || []), episodeId],
      };
      handleUpdateUser(updatedUser);
    }
  };

  // 2. Add 1 credit point when a user uploads/creates content
  const handleContentUploaded = (newUpload: UploadedContent) => {
    if (!currentUser) return;

    setCommunityContent((prev) => [newUpload, ...prev]);

    const newBalance = currentUser.creditBalance + 1;
    const newTransaction = {
      id: `tx-create-${Date.now()}`,
      userId: currentUser.id,
      type: 'create_content' as const,
      amount: 1,
      description: `Uploaded study resource: "${newUpload.title}" (+1 Credit)`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      relatedId: newUpload.id,
    };

    const updatedUser: User = {
      ...currentUser,
      creditBalance: newBalance,
      creditHistory: [newTransaction, ...(currentUser.creditHistory || [])],
      createdContentIds: [...(currentUser.createdContentIds || []), newUpload.id],
    };

    handleUpdateUser(updatedUser);
  };

  // 3. User earned a verified E-Certificate
  const handleCertificateEarned = (cert: EarnedCertificate) => {
    setEarnedCertificates((prev) => [cert, ...prev.filter((c) => c.id !== cert.id)]);
    if (currentUser) {
      const newTx = {
        id: `tx-cert-${Date.now()}`,
        userId: currentUser.id,
        type: 'peer_swap' as const,
        amount: 3,
        description: `Earned Certificate in ${cert.trackTitle} (+3 Credits Honors Award)`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      const updatedUser: User = {
        ...currentUser,
        creditBalance: currentUser.creditBalance + 3,
        creditHistory: [newTx, ...(currentUser.creditHistory || [])],
      };
      handleUpdateUser(updatedUser);
    }
  };

  // Select a course to open in video player
  const handleSelectTrackForLearning = (
    course: CourseTrack,
    episode: CourseEpisode,
    level: 'beginner' | 'intermediate' | 'advanced'
  ) => {
    setActivePlayingTrack(course);
    setActivePlayingEpisode(episode);
    setActivePlayingLevel(level);
  };

  // Swap Request Actions
  const handleCreateProposal = (newProposal: SwapRequest) => {
    setSwapRequests((prev) => [newProposal, ...prev]);
  };

  const handleAcceptSwap = (swapId: string) => {
    setSwapRequests((prev) =>
      prev.map((req) => (req.id === swapId ? { ...req, status: 'accepted' } : req))
    );
  };

  const handleDeclineSwap = (swapId: string) => {
    setSwapRequests((prev) =>
      prev.map((req) => (req.id === swapId ? { ...req, status: 'declined' } : req))
    );
  };

  const handleCompleteSwap = (swapId: string, rating: number, review: string) => {
    setSwapRequests((prev) =>
      prev.map((req) => {
        if (req.id === swapId) {
          return {
            ...req,
            status: 'completed',
            ratingGivenByReceiver: rating,
            reviewGivenByReceiver: review,
          };
        }
        return req;
      })
    );

    // Update currentUser academic progress & award credit for live teaching/learning
    if (currentUser) {
      const newBalance = currentUser.creditBalance + 2;
      const newTransaction = {
        id: `tx-swap-${Date.now()}`,
        userId: currentUser.id,
        type: 'peer_swap' as const,
        amount: 2,
        description: `Completed 1-on-1 peer skill swap session (+2 Credits)`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      const updatedUser: User = {
        ...currentUser,
        creditBalance: newBalance,
        creditHistory: [newTransaction, ...(currentUser.creditHistory || [])],
        academicProgress: {
          ...currentUser.academicProgress,
          creditsExchanged: currentUser.academicProgress.creditsExchanged + 2,
          hoursTaught: currentUser.academicProgress.hoursTaught + 1,
          hoursLearned: currentUser.academicProgress.hoursLearned + 1,
          completedSwapsCount: currentUser.academicProgress.completedSwapsCount + 1,
        },
      };
      handleUpdateUser(updatedUser);
    }
  };

  // Filtered Students List for Tutors Tab
  const filteredStudents = useMemo(() => {
    return users.filter((student) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        student.name.toLowerCase().includes(q) ||
        student.fieldOfStudy.toLowerCase().includes(q) ||
        student.university.toLowerCase().includes(q) ||
        student.skillsOffered.some((s) => s.name.toLowerCase().includes(q)) ||
        student.skillsWanted.some((s) => s.name.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategory === 'All' ||
        student.skillsOffered.some((s) => s.category === selectedCategory);

      const matchesRating = student.rating >= minRating;

      let matchesMutual = true;
      if (mutualMatchOnly && currentUser && student.id !== currentUser.id) {
        const myOfferedNames = currentUser.skillsOffered.map((s) => s.name.toLowerCase());
        const myWantedNames = currentUser.skillsWanted.map((s) => s.name.toLowerCase());

        const peerOfferedNames = student.skillsOffered.map((s) => s.name.toLowerCase());
        const peerWantedNames = student.skillsWanted.map((s) => s.name.toLowerCase());

        const peerWantsMySkill = peerWantedNames.some((pw) =>
          myOfferedNames.some((mo) => mo.includes(pw) || pw.includes(mo))
        );
        const peerOffersMyWanted = peerOfferedNames.some((po) =>
          myWantedNames.some((mw) => mw.includes(po) || po.includes(mw))
        );

        matchesMutual = peerWantsMySkill || peerOffersMyWanted;
      }

      return matchesSearch && matchesCategory && matchesRating && matchesMutual;
    });
  }, [users, searchQuery, selectedCategory, minRating, mutualMatchOnly, currentUser]);

  return (
    <div
      id="skill-swap-app"
      style={
        {
          '--glow-1': activeTheme.cssVariables.ambientGlow1,
          '--glow-2': activeTheme.cssVariables.ambientGlow2,
        } as React.CSSProperties
      }
      className={`min-h-screen ${activeTheme.cssVariables.bgGradient} text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300 relative overflow-x-hidden`}
    >
      {/* Ambient Mesh & Dot Matrix Patterns */}
      <div className="fixed inset-0 pointer-events-none ambient-glow-mesh opacity-70 z-0" />
      <div
        className={`fixed inset-0 pointer-events-none ${
          isDarkMode ? 'tech-grid-pattern opacity-30' : 'tech-grid-pattern-light opacity-25'
        } z-0`}
      />

      {/* Netflix / JioHotstar Style Cinematic Splash Screen Animation */}
      {showSplash && (
        <SplashScreen
          onComplete={() => setShowSplash(false)}
          autoPlaySound={true}
        />
      )}

      {/* User Header with Live Credit Balance & Academic Progress */}
      <Header
        currentUser={currentUser}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        onOpenThemeSelector={() => setThemeModalOpen(true)}
        activeThemeName={activeTheme.name}
        onOpenAcademicProgress={() => setAcademicProgressOpen(true)}
        onOpenAuth={(mode) => {
          setAuthModalMode(mode || 'signup');
          setAuthModalOpen(true);
        }}
        onOpenSwapRequests={() => setSwapManagementOpen(true)}
        onReplaySplash={() => setShowSplash(true)}
        onSelectUser={(u) => setCurrentUser(u)}
        onSignOut={handleSignOut}
        mockUsers={users}
        swapRequests={swapRequests}
        onOpenEditProfile={() => {
          if (currentUser) setSelectedStudentForProfile(currentUser);
        }}
        onOpenWallet={() => setWalletModalOpen(true)}
        onOpenUpload={() => setUploadModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Suggestion Window on Main Screen */}
        <MainScreenSuggestions
          currentUser={currentUser}
          users={users}
          onSelectTrack={(track) => {
            if (track.episodes && track.episodes[0]) {
              handleSelectTrackForLearning(track, track.episodes[0], 'beginner');
            }
          }}
          onProposeSwap={(student) => {
            setSelectedStudentForProposal(student);
          }}
          onViewProfile={(student) => {
            setSelectedStudentForProfile(student);
          }}
          onOpenCertifications={() => setActiveTab('certifications')}
          onOpenLiveSessions={() => setActiveTab('live-sessions')}
          onOpenUpload={() => setUploadModalOpen(true)}
          onOpenWallet={() => setWalletModalOpen(true)}
        />

        {/* Global Navigation Tabs (Courses, Live Sessions, Certifications, Guidelines, Feedback, Mentors, Notes) */}
        <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-200/70 dark:bg-slate-900/80 border border-slate-300/40 dark:border-slate-800/80 backdrop-blur-md overflow-x-auto shadow-inner">
            {/* 1. Courses */}
            <button
              id="tab-courses-btn"
              type="button"
              onClick={() => setActiveTab('courses')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'courses'
                  ? `${activeTheme.cssVariables.activeNavBg} shadow-md`
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Tv size={15} />
              <span>Courses (12 Tracks)</span>
            </button>

            {/* 2. Live Sessions */}
            <button
              id="tab-live-sessions-btn"
              type="button"
              onClick={() => setActiveTab('live-sessions')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'live-sessions'
                  ? `${activeTheme.cssVariables.activeNavBg} shadow-md`
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Video size={15} />
              <span>Live 1-on-1 Sessions</span>
            </button>

            {/* 3. Quizzes & Certification */}
            <button
              id="tab-certifications-btn"
              type="button"
              onClick={() => setActiveTab('certifications')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'certifications'
                  ? `${activeTheme.cssVariables.activeNavBg} shadow-md`
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Award size={15} />
              <span>Quizzes & E-Certificates</span>
            </button>

            {/* 4. Guidelines Portal */}
            <button
              id="tab-guidelines-btn"
              type="button"
              onClick={() => setActiveTab('guidelines')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'guidelines'
                  ? `${activeTheme.cssVariables.activeNavBg} shadow-md`
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Compass size={15} />
              <span>Beginner Roadmaps</span>
            </button>

            {/* 5. Peer Mentors */}
            <button
              id="tab-tutors-btn"
              type="button"
              onClick={() => setActiveTab('tutors')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'tutors'
                  ? `${activeTheme.cssVariables.activeNavBg} shadow-md`
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Users size={15} />
              <span>Peer Mentors</span>
            </button>

            {/* 6. Notes */}
            <button
              id="tab-notes-btn"
              type="button"
              onClick={() => setActiveTab('notes')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'notes'
                  ? `${activeTheme.cssVariables.activeNavBg} shadow-md`
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <BookOpen size={15} />
              <span>Study Notes</span>
            </button>

            {/* 7. App Feedback */}
            <button
              id="tab-feedback-btn"
              type="button"
              onClick={() => setActiveTab('feedback')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'feedback'
                  ? `${activeTheme.cssVariables.activeNavBg} shadow-md`
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <MessageSquareHeart size={15} />
              <span>App Feedback</span>
            </button>
          </div>

          {/* Quick Credit Info Badge */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              onClick={() => setWalletModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300 font-semibold cursor-pointer hover:border-amber-400 transition-colors"
            >
              <Coins size={14} className="text-amber-500" />
              <span>1 Video = -1 Credit • Upload = +1 Credit • Exam Pass = +3</span>
            </div>
          </div>
        </div>

        {/* TAB 1: Course Catalog (Java, Python, C, C++, PHP, SQL, HTML, CSS, JavaScript, C#, TypeScript, Spoken English) */}
        {activeTab === 'courses' && (
          <CourseCatalog
            currentUser={currentUser}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectEpisode={handleSelectTrackForLearning}
            onOpenWallet={() => setWalletModalOpen(true)}
          />
        )}

        {/* TAB 2: Live 1-on-1 Sessions Portal */}
        {activeTab === 'live-sessions' && (
          <LiveSessionsPortal
            currentUser={currentUser}
            users={users}
            onOpenAuth={() => {
              setAuthModalMode('signin');
              setAuthModalOpen(true);
            }}
            onUpdateUserCredits={(amt, desc) => {
              if (currentUser) {
                const newTx = {
                  id: `tx-live-${Date.now()}`,
                  userId: currentUser.id,
                  type: 'peer_swap' as const,
                  amount: amt,
                  description: desc,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                };
                const updatedUser: User = {
                  ...currentUser,
                  creditBalance: currentUser.creditBalance + amt,
                  creditHistory: [newTx, ...(currentUser.creditHistory || [])],
                };
                handleUpdateUser(updatedUser);
              }
            }}
          />
        )}

        {/* TAB 3: Quizzes & E-Certificates Portal */}
        {activeTab === 'certifications' && (
          <CertificationsPortal
            currentUser={currentUser}
            earnedCertificates={earnedCertificates}
            onCertificateEarned={handleCertificateEarned}
            onOpenAuth={() => {
              setAuthModalMode('signin');
              setAuthModalOpen(true);
            }}
          />
        )}

        {/* TAB 4: Guidelines & Beginner Roadmaps Portal */}
        {activeTab === 'guidelines' && (
          <GuidelinesPortal
            onSelectCourse={(trackId) => {
              setActiveTab('courses');
            }}
          />
        )}

        {/* TAB 5: Peer Mentors Directory */}
        {activeTab === 'tutors' && (
          <div className="space-y-8">
            {/* Hero Banner & Search / Filter Controls */}
            <HeroAndFilter
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              minRating={minRating}
              onMinRatingChange={setMinRating}
              mutualMatchOnly={mutualMatchOnly}
              onToggleMutualMatch={() => setMutualMatchOnly(!mutualMatchOnly)}
              currentUser={currentUser}
              totalStudentsCount={users.length}
              allUsers={users}
              onProposeSwap={(student) => {
                if (!currentUser) {
                  setAuthModalOpen(true);
                } else {
                  setSelectedStudentForProposal(student);
                }
              }}
              onViewProfile={(student) => setSelectedStudentForProfile(student)}
            />

            {/* Directory Section Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 dark:text-white">
                    Available Student Mentors & Peers
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                    {filteredStudents.length} Students
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Connect 1-on-1 to exchange practical coursework, coding, design, and spoken language skills
                </p>
              </div>

              {currentUser && (
                <button
                  id="header-create-swap-btn"
                  type="button"
                  onClick={() => {
                    const otherStudent = users.find((u) => u.id !== currentUser.id) || users[1];
                    setSelectedStudentForProposal(otherStudent);
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Plus size={15} />
                  <span>Propose New Skill Swap</span>
                </button>
              )}
            </div>

            {/* Students Cards Grid */}
            {filteredStudents.length === 0 ? (
              <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-500 mx-auto flex items-center justify-center mb-3">
                  <Search size={24} />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  No matching student mentors found
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                  Try adjusting your search query, clearing filters, or resetting category to 'All'.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setMinRating(0);
                    setMutualMatchOnly(false);
                  }}
                  className="mt-4 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredStudents.map((student) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    onProposeSwap={(target) => {
                      if (!currentUser) {
                        setAuthModalOpen(true);
                      } else {
                        setSelectedStudentForProposal(target);
                      }
                    }}
                    onViewProfile={(target) => setSelectedStudentForProfile(target)}
                    onStartChat={(target) => {
                      if (!currentUser) {
                        setAuthModalOpen(true);
                      } else {
                        setSelectedStudentForProposal(target);
                      }
                    }}
                    isCurrentUser={currentUser?.id === student.id}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: Community Shared Study Notes */}
        {activeTab === 'notes' && (
          <CommunityNotesGallery
            contentList={communityContent}
            searchQuery={searchQuery}
            onOpenUpload={() => setUploadModalOpen(true)}
            currentUser={currentUser}
          />
        )}

        {/* TAB 7: App Feedback & Roadmap Portal */}
        {activeTab === 'feedback' && (
          <AppFeedbackPortal
            currentUser={currentUser}
            onOpenAuth={() => {
              setAuthModalMode('signin');
              setAuthModalOpen(true);
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 py-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SkillSwapLogo size={36} showTagline={false} />
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Skill Swap — Student Peer Learning, Quizzes & Certification
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                12 Tracks • 1-on-1 Live Sessions • E-Certificates • Beginner Roadmaps • Community Roadmap
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={() => setShowSplash(true)}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              Replay Cinematic Intro
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => {
                if (currentUser) setWalletModalOpen(true);
                else setAuthModalOpen(true);
              }}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              Credit Wallet
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => {
                if (currentUser) setAcademicProgressOpen(true);
                else setAuthModalOpen(true);
              }}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              Academic Progress
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={toggleTheme}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      </footer>

      {/* ================= MODALS & OVERLAYS ================= */}

      {/* Course Video Player & Module Summary Modal */}
      {activePlayingTrack && activePlayingEpisode && (
        <CoursePlayerModal
          isOpen={Boolean(activePlayingTrack && activePlayingEpisode)}
          onClose={() => {
            setActivePlayingTrack(null);
            setActivePlayingEpisode(null);
          }}
          course={activePlayingTrack}
          initialEpisode={activePlayingEpisode}
          initialLevel={activePlayingLevel}
          currentUser={currentUser}
          onUnlockEpisode={handleUnlockEpisode}
          onCompleteEpisode={handleCompleteEpisode}
          onOpenUpload={() => {
            setActivePlayingTrack(null);
            setActivePlayingEpisode(null);
            setUploadModalOpen(true);
          }}
        />
      )}

      {/* Credit Wallet Modal */}
      {currentUser && (
        <CreditWalletModal
          isOpen={walletModalOpen}
          onClose={() => setWalletModalOpen(false)}
          currentUser={currentUser}
          onOpenUpload={() => {
            setWalletModalOpen(false);
            setUploadModalOpen(true);
          }}
          onOpenSwapDirectory={() => {
            setWalletModalOpen(false);
            setActiveTab('tutors');
          }}
        />
      )}

      {/* Upload Study Content Modal (+1 Credit Reward) */}
      {currentUser && (
        <UploadContentModal
          isOpen={uploadModalOpen}
          onClose={() => setUploadModalOpen(false)}
          currentUser={currentUser}
          onUploadSuccess={handleContentUploaded}
        />
      )}

      {/* Auth Modal (Sign Up & Sign In with Name, Study, Age, Email, Pass, Photo) */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        onLoginSuccess={handleLoginSuccess}
        mockUsers={users}
      />

      {/* Academic Progress Modal */}
      {currentUser && (
        <AcademicProgressModal
          isOpen={academicProgressOpen}
          onClose={() => setAcademicProgressOpen(false)}
          user={currentUser}
        />
      )}

      {/* Student Profile Detail Modal */}
      {selectedStudentForProfile && (
        <StudentProfileModal
          isOpen={Boolean(selectedStudentForProfile)}
          onClose={() => setSelectedStudentForProfile(null)}
          student={selectedStudentForProfile}
          currentUser={currentUser}
          onProposeSwap={(target) => {
            setSelectedStudentForProposal(target);
          }}
          onUpdateUser={handleUpdateUser}
        />
      )}

      {/* Skill Swap Proposal Modal */}
      {selectedStudentForProposal && currentUser && (
        <SwapProposalModal
          isOpen={Boolean(selectedStudentForProposal)}
          onClose={() => setSelectedStudentForProposal(null)}
          targetStudent={selectedStudentForProposal}
          currentUser={currentUser}
          onSubmitProposal={handleCreateProposal}
        />
      )}

      {/* Swap Requests Management Modal */}
      {currentUser && (
        <SwapManagementModal
          isOpen={swapManagementOpen}
          onClose={() => setSwapManagementOpen(false)}
          currentUser={currentUser}
          swapRequests={swapRequests}
          onAcceptSwap={handleAcceptSwap}
          onDeclineSwap={handleDeclineSwap}
          onCompleteSwap={handleCompleteSwap}
          onOpenStudyRoom={(swap) => {
            setSwapManagementOpen(false);
            setActiveLiveStudySwap(swap);
          }}
        />
      )}

      {/* Live Study Room Simulator Modal */}
      {activeLiveStudySwap && currentUser && (
        <LiveStudyRoomModal
          isOpen={Boolean(activeLiveStudySwap)}
          onClose={() => setActiveLiveStudySwap(null)}
          swap={activeLiveStudySwap}
          currentUser={currentUser}
          onCompleteSession={(swapId) => {
            handleCompleteSwap(swapId, 5, 'Terrific live session! Highly informative.');
          }}
        />
      )}

      {/* Visual Aesthetic & Theme Customizer Modal */}
      <ThemeSelectorModal
        isOpen={themeModalOpen}
        onClose={() => setThemeModalOpen(false)}
        activeThemeId={activeThemeId}
        onSelectTheme={handleSelectTheme}
      />
    </div>
  );
}
