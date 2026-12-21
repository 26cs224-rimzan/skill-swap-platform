import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { User } from '../types';
import { SkillSwapLogo } from './SkillSwapLogo';
import {
  X,
  User as UserIcon,
  BookOpen,
  Mail,
  Lock,
  Calendar,
  Upload,
  Camera,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
  GraduationCap,
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
  onLoginSuccess: (user: User) => void;
  mockUsers: User[];
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80',
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'signup',
  onLoginSuccess,
  mockUsers,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sign Up Form State
  const [signupForm, setSignupForm] = useState({
    name: '',
    fieldOfStudy: '',
    age: '20',
    email: '',
    password: '',
    confirmPassword: '',
    university: 'Stanford University',
    yearOfStudy: 'Sophomore (2nd Year)',
    avatarUrl: PRESET_AVATARS[0],
    skillOfferName: '',
    skillOfferCategory: 'Computer Science & Tech' as const,
    skillWantName: '',
  });

  // Sign In Form State
  const [signinForm, setSigninForm] = useState({
    email: 'alex.rivera@stanford.edu',
    password: 'password123',
  });

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSignupForm((prev) => ({
            ...prev,
            avatarUrl: event.target!.result as string,
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!signupForm.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!signupForm.fieldOfStudy.trim()) {
      setErrorMsg('Please specify your Field of Study.');
      return;
    }
    const ageNum = parseInt(signupForm.age, 10);
    if (isNaN(ageNum) || ageNum < 16 || ageNum > 99) {
      setErrorMsg('Please enter a valid student age (16-99).');
      return;
    }
    if (!signupForm.email.includes('@')) {
      setErrorMsg('Please enter a valid university or student email address.');
      return;
    }
    if (signupForm.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    if (signupForm.password !== signupForm.confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: signupForm.name.trim(),
      email: signupForm.email.trim(),
      fieldOfStudy: signupForm.fieldOfStudy.trim(),
      age: ageNum,
      avatarUrl: signupForm.avatarUrl || PRESET_AVATARS[0],
      university: signupForm.university.trim() || 'University Member',
      yearOfStudy: signupForm.yearOfStudy,
      bio: `Student of ${signupForm.fieldOfStudy}. Excited to trade skills and learn collaboratively on Skill Swap!`,
      rating: 5.0,
      reviewsCount: 0,
      verifiedStudent: true,
      availability: 'Flexible (Afternoons & Weekends)',
      joinedDate: 'Just now',
      skillsOffered: [
        {
          id: `so-${Date.now()}-1`,
          name: signupForm.skillOfferName.trim() || `${signupForm.fieldOfStudy} Basics`,
          category: signupForm.skillOfferCategory,
          level: 'Intermediate',
          endorsements: 1,
          description: `Practical guidance in ${signupForm.skillOfferName || signupForm.fieldOfStudy}.`,
          tagColor: 'blue',
        },
      ],
      skillsWanted: [
        {
          id: `sw-${Date.now()}-1`,
          name: signupForm.skillWantName.trim() || 'General Study Collaboration',
          category: 'Computer Science & Tech',
          urgency: 'High',
          goal: 'Accelerate learning through peer practice.',
        },
      ],
      academicProgress: {
        gpa: 3.85,
        academicLevel: 'New Swapper',
        creditsExchanged: 2,
        hoursTaught: 0,
        hoursLearned: 0,
        completedSwapsCount: 0,
        studyStreakDays: 1,
        synergyScore: 75,
        badges: [
          {
            id: `badge-${Date.now()}`,
            title: 'Welcome Pioneer',
            description: 'Created account and joined the peer skill network.',
            icon: 'Sparkles',
            unlockedAt: 'Today',
            tier: 'Bronze',
          },
        ],
        milestones: [
          {
            id: 'm-new-1',
            title: 'First Skill Swap Completed',
            target: 1,
            current: 0,
            unit: 'swap',
            completed: false,
          },
          {
            id: 'm-new-2',
            title: 'Receive First Peer Endorsement',
            target: 1,
            current: 0,
            unit: 'endorsement',
            completed: false,
          },
        ],
      },
      creditBalance: 15,
      creditHistory: [
        {
          id: `tx-welcome-${Date.now()}`,
          userId: `user-${Date.now()}`,
          amount: 15,
          type: 'grant',
          description: 'Welcome Starter Credits Grant for new student',
          timestamp: 'Account creation',
        },
      ],
      unlockedEpisodeIds: ['py-beg-ep1', 'java-beg-ep1', 'html-beg-ep1', 'js-beg-ep1'],
      watchedEpisodeIds: [],
      createdContentIds: [],
      reviews: [],
    };

    onLoginSuccess(newUser);
    onClose();
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const found = mockUsers.find(
      (u) => u.email.toLowerCase() === signinForm.email.toLowerCase()
    );

    if (found) {
      onLoginSuccess(found);
      onClose();
    } else {
      // Default to first user or create session
      const fallback = mockUsers[0];
      onLoginSuccess(fallback);
      onClose();
    }
  };

  const handleQuickLoginAs = (user: User) => {
    onLoginSuccess(user);
    onClose();
  };

  return (
    <div
      id="auth-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        id="auth-modal-content"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative w-full max-w-xl my-8 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="relative px-6 pt-6 pb-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <button
            id="auth-modal-close-btn"
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-3">
            <SkillSwapLogo size={44} showTagline={false} glow={true} className="bg-white rounded-full p-1 shadow" />
            <div>
              <h2 className="text-xl font-bold font-serif tracking-tight">
                {mode === 'signup' ? 'Join Skill Swap' : 'Welcome Back'}
              </h2>
              <p className="text-xs text-blue-100 font-medium">
                {mode === 'signup'
                  ? 'Connect with university peers & exchange valuable practical skills'
                  : 'Sign in to manage your active swaps and academic progress'}
              </p>
            </div>
          </div>

          {/* Mode Switch Tabs */}
          <div className="flex items-center gap-2 mt-4 p-1 bg-black/20 rounded-xl backdrop-blur-sm">
            <button
              id="auth-tab-signup"
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg('');
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                mode === 'signup'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Student Sign Up
            </button>
            <button
              id="auth-tab-signin"
              type="button"
              onClick={() => {
                setMode('signin');
                setErrorMsg('');
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                mode === 'signin'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {mode === 'signup' ? (
            /* ================= SIGN UP FORM ================= */
            <form id="signup-form" onSubmit={handleSignUpSubmit} className="space-y-4">
              {/* Profile Photo Upload & Preset Selection */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Camera size={14} className="text-blue-500" />
                    Profile Photo Upload
                  </span>
                  <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                    Upload image or pick an avatar
                  </span>
                </label>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="relative group shrink-0">
                    <img
                      src={signupForm.avatarUrl}
                      alt="Avatar preview"
                      className="w-16 h-16 rounded-full object-cover ring-2 ring-blue-500/50 shadow-md"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity cursor-pointer"
                      title="Upload custom image"
                    >
                      <Upload size={16} />
                    </button>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  <div className="flex-1 w-full">
                    <div className="flex items-center gap-2 mb-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Upload size={13} />
                        <span>Choose File</span>
                      </button>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">or pick student preset:</span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {PRESET_AVATARS.slice(0, 5).map((url, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSignupForm((p) => ({ ...p, avatarUrl: url }))}
                          className={`w-7 h-7 rounded-full overflow-hidden border-2 transition-transform cursor-pointer ${
                            signupForm.avatarUrl === url
                              ? 'border-blue-600 scale-110 shadow-sm'
                              : 'border-transparent hover:scale-105 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={url} alt={`Preset ${idx + 1}`} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid Inputs: Name & Field of Study */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Student Full Name *
                  </label>
                  <div className="relative">
                    <UserIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signup-name"
                      type="text"
                      required
                      placeholder="e.g. Maya Chen"
                      value={signupForm.name}
                      onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Field of Study / Major *
                  </label>
                  <div className="relative">
                    <BookOpen size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signup-field-of-study"
                      type="text"
                      required
                      placeholder="e.g. Biomedical Engineering"
                      value={signupForm.fieldOfStudy}
                      onChange={(e) => setSignupForm({ ...signupForm, fieldOfStudy: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Age, University, Year */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Age *
                  </label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signup-age"
                      type="number"
                      min="16"
                      max="99"
                      required
                      placeholder="21"
                      value={signupForm.age}
                      onChange={(e) => setSignupForm({ ...signupForm, age: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    University / College
                  </label>
                  <div className="relative">
                    <GraduationCap size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signup-university"
                      type="text"
                      placeholder="e.g. Stanford / MIT"
                      value={signupForm.university}
                      onChange={(e) => setSignupForm({ ...signupForm, university: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Academic Year
                  </label>
                  <select
                    id="signup-year"
                    value={signupForm.yearOfStudy}
                    onChange={(e) => setSignupForm({ ...signupForm, yearOfStudy: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Freshman (1st Year)">Freshman (1st Year)</option>
                    <option value="Sophomore (2nd Year)">Sophomore (2nd Year)</option>
                    <option value="Junior (3rd Year)">Junior (3rd Year)</option>
                    <option value="Senior (4th Year)">Senior (4th Year)</option>
                    <option value="Graduate / Master">Graduate / Master</option>
                    <option value="PhD Candidate">PhD Candidate</option>
                  </select>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Student Email *
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="signup-email"
                    type="email"
                    required
                    placeholder="student.name@university.edu"
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Password & Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Min 6 characters"
                      value={signupForm.password}
                      onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                      className="w-full pl-9 pr-10 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signup-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Re-enter password"
                      value={signupForm.confirmPassword}
                      onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Initial Skill Exchange Preference */}
              <div className="p-3.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50">
                <p className="text-xs font-bold text-blue-900 dark:text-blue-300 mb-2 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-blue-500" />
                  Your Initial Skill Swap Setup
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <span className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                      A Skill You Can Teach / Offer:
                    </span>
                    <input
                      id="signup-skill-offer"
                      type="text"
                      placeholder="e.g. Python, Figma, French, Math"
                      value={signupForm.skillOfferName}
                      onChange={(e) => setSignupForm({ ...signupForm, skillOfferName: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                      A Skill You Want to Learn:
                    </span>
                    <input
                      id="signup-skill-want"
                      type="text"
                      placeholder="e.g. Machine Learning, UI Design, R"
                      value={signupForm.skillWantName}
                      onChange={(e) => setSignupForm({ ...signupForm, skillWantName: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="signup-submit-btn"
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Create Student Account & Start Swapping</span>
                <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            /* ================= SIGN IN FORM ================= */
            <div className="space-y-5">
              <form id="signin-form" onSubmit={handleSignInSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Student Email
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signin-email"
                      type="email"
                      required
                      placeholder="e.g. alex.rivera@stanford.edu"
                      value={signinForm.email}
                      onChange={(e) => setSigninForm({ ...signinForm, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signin-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Enter password"
                      value={signinForm.password}
                      onChange={(e) => setSigninForm({ ...signinForm, password: e.target.value })}
                      className="w-full pl-9 pr-10 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                <button
                  id="signin-submit-btn"
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Sign In to Skill Swap</span>
                  <ArrowRight size={16} />
                </button>
              </form>

              {/* Quick 1-Click Demo Login Selector for 8 Mock Profiles */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    One-Click Demo Login as Mock Student:
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">8 Profiles Available</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {mockUsers.map((user) => (
                    <button
                      key={user.id}
                      type="button"
                      onClick={() => handleQuickLoginAs(user)}
                      className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-blue-50 dark:hover:bg-blue-900/30 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 text-left transition-all group cursor-pointer"
                      title={`Login as ${user.name} (${user.fieldOfStudy})`}
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={user.avatarUrl}
                          alt={user.name}
                          className="w-7 h-7 rounded-full object-cover shrink-0 ring-1 ring-slate-300 dark:ring-slate-600 group-hover:ring-blue-500"
                        />
                        <div className="overflow-hidden">
                          <p className="text-xs font-semibold truncate group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {user.name.split(' ')[0]}
                          </p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {user.fieldOfStudy}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
