import React, { useState } from 'react';
import { User, SwapRequest } from '../types';
import { UserAvatar } from './UserAvatar';
import {
  Video,
  Calendar,
  Clock,
  MessageSquare,
  HelpCircle,
  Star,
  CheckCircle2,
  Sparkles,
  Users,
  Plus,
  Send,
  Code2,
  Check,
  Award,
  ChevronRight,
  Flame,
  FileCode,
  Shield,
  Layers,
  Repeat,
  Smile,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LiveSessionScheduleItem {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorAvatar: string;
  tutorField: string;
  studentId: string;
  studentName: string;
  topic: string;
  languageTrack: string;
  isWeeklyRecurring: boolean;
  dayOfWeek: string;
  timeSlot: string;
  durationMinutes: number;
  initialDoubt: string;
  codeSnippet?: string;
  status: 'scheduled' | 'in_progress' | 'completed';
  createdAt: string;
  meetingLink: string;
}

interface DoubtItem {
  id: string;
  question: string;
  codeSnippet?: string;
  studentName: string;
  status: 'unresolved' | 'resolving' | 'resolved';
  resolutionNote?: string;
  timestamp: string;
}

interface LiveChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'student' | 'tutor';
  text: string;
  codeSnippet?: string;
  timestamp: string;
}

interface LiveSessionsPortalProps {
  currentUser: User | null;
  users: User[];
  onOpenAuth: () => void;
  onUpdateUserCredits?: (amount: number, reason: string) => void;
}

export const LiveSessionsPortal: React.FC<LiveSessionsPortalProps> = ({
  currentUser,
  users,
  onOpenAuth,
  onUpdateUserCredits,
}) => {
  // Initial seed scheduled sessions
  const [sessions, setSessions] = useState<LiveSessionScheduleItem[]>(() => {
    const saved = localStorage.getItem('skillswap_live_sessions');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 'sess-1',
        tutorId: 'user-2', // Priya Sharma
        tutorName: 'Priya Sharma',
        tutorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        tutorField: 'Data Science & Bioinformatics',
        studentId: 'user-1',
        studentName: 'Alex Rivera',
        topic: 'BioPython SeqIO & Gene Sequence Alignment Debugging',
        languageTrack: 'Python',
        isWeeklyRecurring: true,
        dayOfWeek: 'Every Tuesday & Thursday',
        timeSlot: '6:30 PM - 7:30 PM EST',
        durationMinutes: 60,
        initialDoubt: 'How to efficiently parse large FASTA files using BioPython without exhausting system RAM?',
        codeSnippet: 'from Bio import SeqIO\nfor record in SeqIO.parse("genomic.fasta", "fasta"):\n    print(record.id, len(record.seq))',
        status: 'scheduled',
        createdAt: '2 days ago',
        meetingLink: 'https://meet.skillswap.edu/bio-python-room-402',
      },
      {
        id: 'sess-2',
        tutorId: 'user-3', // Marcus Vance
        tutorName: 'Marcus Vance',
        tutorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        tutorField: 'Software Engineering & Enterprise Java',
        studentId: 'user-1',
        studentName: 'Alex Rivera',
        topic: 'Spring Boot Dependency Injection & Repository Layer',
        languageTrack: 'Java',
        isWeeklyRecurring: false,
        dayOfWeek: 'Saturday',
        timeSlot: '4:00 PM - 5:00 PM EST',
        durationMinutes: 60,
        initialDoubt: 'Best practices for writing unit tests with @MockBean in Spring Boot 3.',
        status: 'scheduled',
        createdAt: '1 day ago',
        meetingLink: 'https://meet.skillswap.edu/java-spring-room-108',
      },
    ];
  });

  // State for scheduling modal
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedTutorId, setSelectedTutorId] = useState(users[1]?.id || 'user-2');
  const [isRecurring, setIsRecurring] = useState(true);
  const [selectedDay, setSelectedDay] = useState('Monday & Thursday');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('6:00 PM - 7:00 PM');
  const [sessionTopic, setSessionTopic] = useState('');
  const [sessionLanguage, setSessionLanguage] = useState('Python');
  const [doubtText, setDoubtText] = useState('');
  const [doubtCode, setDoubtCode] = useState('');

  // Interactive option tab per session widget ('agenda' | 'doubt' | 'tutor' | 'tools')
  const [sessionWidgetOptions, setSessionWidgetOptions] = useState<Record<string, 'agenda' | 'doubt' | 'tutor' | 'tools'>>({
    'sess-1': 'agenda',
    'sess-2': 'agenda',
  });
  const [expandedSessions, setExpandedSessions] = useState<Record<string, boolean>>({
    'sess-1': true,
    'sess-2': false,
  });

  const handleToggleSessionExpand = (sessionId: string) => {
    setExpandedSessions((prev) => ({
      ...prev,
      [sessionId]: !prev[sessionId],
    }));
  };

  const handleSelectSessionOption = (sessionId: string, option: 'agenda' | 'doubt' | 'tutor' | 'tools') => {
    setSessionWidgetOptions((prev) => ({
      ...prev,
      [sessionId]: option,
    }));
    setExpandedSessions((prev) => ({
      ...prev,
      [sessionId]: true,
    }));
  };

  // Active Interactive Live Session Room State
  const [activeRoomSession, setActiveRoomSession] = useState<LiveSessionScheduleItem | null>(null);

  // Live Chat messages for active room
  const [chatMessages, setChatMessages] = useState<LiveChatMessage[]>([
    {
      id: 'msg-1',
      senderId: 'user-2',
      senderName: 'Priya Sharma (Tutor)',
      senderRole: 'tutor',
      text: "Hello! Welcome to our 1-on-1 live session. I see your note on BioPython memory optimization. Let's walk through generator streaming together!",
      timestamp: '6:30 PM',
    },
  ]);
  const [newMessageText, setNewMessageText] = useState('');
  const [showCodeInputInChat, setShowCodeInputInChat] = useState(false);
  const [chatCodeText, setChatCodeText] = useState('');

  // Doubts queue in active room
  const [roomDoubts, setRoomDoubts] = useState<DoubtItem[]>([
    {
      id: 'd-1',
      question: 'How to stream large FASTA files in chunks rather than loading all into a list?',
      codeSnippet: '# Current slow code:\nrecords = list(SeqIO.parse("large.fasta", "fasta"))\n# Takes 4GB RAM!',
      studentName: 'Alex Rivera',
      status: 'resolving',
      timestamp: '6:32 PM',
    },
  ]);
  const [newDoubtInput, setNewDoubtInput] = useState('');
  const [newDoubtCodeInput, setNewDoubtCodeInput] = useState('');
  const [showAddDoubtForm, setShowAddDoubtForm] = useState(false);

  // Post-Session Review Modal
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [completedSessionForReview, setCompletedSessionForReview] = useState<LiveSessionScheduleItem | null>(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [selectedEndorsementTags, setSelectedEndorsementTags] = useState<string[]>([
    'Crystal Clear Explanations',
    'Code Quality Mentor',
  ]);

  // Persist sessions
  const saveSessions = (updated: LiveSessionScheduleItem[]) => {
    setSessions(updated);
    localStorage.setItem('skillswap_live_sessions', JSON.stringify(updated));
  };

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }

    const tutor = users.find((u) => u.id === selectedTutorId) || users[1];

    const newSess: LiveSessionScheduleItem = {
      id: `sess-${Date.now()}`,
      tutorId: tutor.id,
      tutorName: tutor.name,
      tutorAvatar: tutor.avatarUrl,
      tutorField: tutor.fieldOfStudy,
      studentId: currentUser.id,
      studentName: currentUser.name,
      topic: sessionTopic || `Weekly 1-on-1 ${sessionLanguage} Tutoring`,
      languageTrack: sessionLanguage,
      isWeeklyRecurring: isRecurring,
      dayOfWeek: selectedDay,
      timeSlot: selectedTimeSlot,
      durationMinutes: 60,
      initialDoubt: doubtText,
      codeSnippet: doubtCode,
      status: 'scheduled',
      createdAt: 'Just now',
      meetingLink: `https://meet.skillswap.edu/${sessionLanguage.toLowerCase()}-room-${Math.floor(100 + Math.random() * 900)}`,
    };

    saveSessions([newSess, ...sessions]);
    setShowScheduleModal(false);

    // Reset inputs
    setSessionTopic('');
    setDoubtText('');
    setDoubtCode('');

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (e) {}
  };

  const handleLaunchRoom = (session: LiveSessionScheduleItem) => {
    setActiveRoomSession(session);
    // Initialize doubt from session if present
    if (session.initialDoubt) {
      setRoomDoubts([
        {
          id: `d-${Date.now()}`,
          question: session.initialDoubt,
          codeSnippet: session.codeSnippet,
          studentName: session.studentName,
          status: 'resolving',
          timestamp: 'Just now',
        },
      ]);
    }
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim() && !chatCodeText.trim()) return;

    const newMsg: LiveChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUser?.id || 'student',
      senderName: currentUser?.name || 'Student',
      senderRole: 'student',
      text: newMessageText,
      codeSnippet: chatCodeText || undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setNewMessageText('');
    setChatCodeText('');
    setShowCodeInputInChat(false);

    // Simulated tutor response after 1.5 seconds
    setTimeout(() => {
      const tutorReply: LiveChatMessage = {
        id: `msg-rep-${Date.now()}`,
        senderId: activeRoomSession?.tutorId || 'tutor',
        senderName: `${activeRoomSession?.tutorName || 'Tutor'} (Tutor)`,
        senderRole: 'tutor',
        text: 'Got it! I see your point. Let’s break that snippet down into a generator iterator with `yield` so only one line stays in memory at any time.',
        codeSnippet: 'def stream_fasta(filepath):\n    with open(filepath) as f:\n        for line in f:\n            yield line.strip()',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages((prev) => [...prev, tutorReply]);
    }, 1500);
  };

  const handleAddDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDoubtInput.trim()) return;

    const newD: DoubtItem = {
      id: `doubt-${Date.now()}`,
      question: newDoubtInput,
      codeSnippet: newDoubtCodeInput || undefined,
      studentName: currentUser?.name || 'Student',
      status: 'unresolved',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setRoomDoubts((prev) => [newD, ...prev]);
    setNewDoubtInput('');
    setNewDoubtCodeInput('');
    setShowAddDoubtForm(false);
  };

  const handleResolveDoubt = (doubtId: string) => {
    setRoomDoubts((prev) =>
      prev.map((d) =>
        d.id === doubtId
          ? {
              ...d,
              status: 'resolved',
              resolutionNote: 'Solved in live call with code example!',
            }
          : d
      )
    );
    try {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.5 },
      });
    } catch (e) {}
  };

  const handleEndSession = () => {
    if (activeRoomSession) {
      setCompletedSessionForReview(activeRoomSession);
      setShowReviewModal(true);
      setActiveRoomSession(null);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!completedSessionForReview) return;

    // Mark session as completed
    const updated = sessions.map((s) =>
      s.id === completedSessionForReview.id ? { ...s, status: 'completed' as const } : s
    );
    saveSessions(updated);

    // Award credits
    if (onUpdateUserCredits) {
      onUpdateUserCredits(2, `Completed Live 1-on-1 Session with ${completedSessionForReview.tutorName}`);
    }

    setShowReviewModal(false);
    setCompletedSessionForReview(null);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.5 },
      });
    } catch (e) {}
  };

  const toggleEndorsement = (tag: string) => {
    setSelectedEndorsementTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div id="live-sessions-portal" className="space-y-8 animate-fadeIn">
      {/* Hero Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-emerald-500/30 shadow-[0_0_25px_rgba(16,185,129,0.1)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <Video size={14} className="text-emerald-400" />
            <span>Weekly 1-on-1 Live Tutoring & Doubt Clearing</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
            Schedule Live Peer Study Sessions
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Connect weekly with verified student mentors for 1-on-1 video calls. Clear doubts, review code snippets, and complete structured problem-solving with collaborative real-time tools.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!currentUser) onOpenAuth();
            else setShowScheduleModal(true);
          }}
          className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus size={18} />
          <span>Request / Schedule Weekly Session</span>
        </button>
      </div>

      {/* Main Scheduled Sessions Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold font-display text-white">
              Your Scheduled Live Tutoring Sessions
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
              {sessions.length} Active
            </span>
          </div>
        </div>

        {sessions.length === 0 ? (
          <div className="p-12 text-center bg-zinc-950 rounded-3xl border border-zinc-800 space-y-3">
            <Video size={36} className="text-emerald-400 mx-auto" />
            <h4 className="text-base font-bold text-white">No Live Sessions Scheduled</h4>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              Schedule a weekly recurring session or a one-time doubt clearing deep dive with any of our student mentors.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {sessions.map((sess) => {
              const isExpanded = !!expandedSessions[sess.id];
              const activeOption = sessionWidgetOptions[sess.id] || 'agenda';
              const tutorUser = users.find((u) => u.id === sess.tutorId);

              return (
                <div
                  key={sess.id}
                  id={`session-widget-${sess.id}`}
                  className={`w-full rounded-2xl bg-zinc-950 border transition-all duration-200 overflow-hidden ${
                    isExpanded
                      ? 'border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.12)]'
                      : 'border-zinc-850 hover:border-zinc-700 shadow-sm hover:shadow-md'
                  }`}
                >
                  {/* Full-Row Header Bar */}
                  <div className="p-4 sm:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-zinc-950">
                    {/* Left: Tutor & Topic Identity */}
                    <div
                      className="flex items-center gap-3.5 cursor-pointer flex-1 min-w-0"
                      onClick={() => handleToggleSessionExpand(sess.id)}
                    >
                      <UserAvatar
                        name={sess.tutorName}
                        size="lg"
                        shape="rounded-2xl"
                        className="ring-2 ring-emerald-500/40 shadow-sm shrink-0"
                      />

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold text-base sm:text-lg text-white hover:text-emerald-400 transition-colors truncate">
                            {sess.topic}
                          </h4>
                          <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold">
                            {sess.languageTrack}
                          </span>
                          {sess.isWeeklyRecurring && (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[10px] font-bold flex items-center gap-1 border border-emerald-500/20">
                              <Repeat size={10} /> Weekly
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-400 truncate mt-0.5">
                          Tutor: <span className="text-zinc-200 font-semibold">{sess.tutorName}</span> ({sess.tutorField}) • {sess.dayOfWeek} • {sess.timeSlot}
                        </p>
                      </div>
                    </div>

                    {/* Right: Interactive Option Tabs & CTAs */}
                    <div className="flex items-center gap-2 shrink-0 w-full lg:w-auto justify-between lg:justify-end flex-wrap">
                      {/* Option Selector Pills */}
                      <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
                        <button
                          type="button"
                          onClick={() => handleSelectSessionOption(sess.id, 'agenda')}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                            isExpanded && activeOption === 'agenda'
                              ? 'bg-emerald-500 text-black font-bold shadow-sm'
                              : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                          }`}
                        >
                          Agenda
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectSessionOption(sess.id, 'doubt')}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                            isExpanded && activeOption === 'doubt'
                              ? 'bg-emerald-500 text-black font-bold shadow-sm'
                              : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                          }`}
                        >
                          Doubt & Code
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectSessionOption(sess.id, 'tutor')}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                            isExpanded && activeOption === 'tutor'
                              ? 'bg-emerald-500 text-black font-bold shadow-sm'
                              : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                          }`}
                        >
                          Tutor Profile
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectSessionOption(sess.id, 'tools')}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                            isExpanded && activeOption === 'tools'
                              ? 'bg-emerald-500 text-black font-bold shadow-sm'
                              : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                          }`}
                        >
                          Live Room Tools
                        </button>
                      </div>

                      {/* Main CTAs */}
                      <button
                        type="button"
                        onClick={() => handleLaunchRoom(sess)}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-black text-xs font-bold shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Video size={14} />
                        <span>Join Live Room</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setCompletedSessionForReview(sess);
                          setShowReviewModal(true);
                        }}
                        className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                        title="Leave review & claim credits"
                      >
                        <Star size={14} className="text-amber-400" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleSessionExpand(sess.id)}
                        className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                        title={isExpanded ? 'Collapse Widget' : 'Expand Widget'}
                      >
                        <ChevronRight
                          size={14}
                          className={`transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Expandable Information Panel */}
                  {isExpanded && (
                    <div className="border-t border-zinc-850 bg-zinc-900/40 p-4 sm:p-6 animate-fadeIn">
                      {/* OPTION 1: Agenda & Session Plan */}
                      {activeOption === 'agenda' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2 md:col-span-2">
                            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                              Session Roadmap & Goals
                            </span>
                            <h4 className="text-sm font-bold text-white">{sess.topic}</h4>
                            <p className="text-xs text-zinc-300 leading-relaxed">
                              This 60-minute session focuses on interactive code architecture, edge-case debugging, and practical problem solving in {sess.languageTrack}. You will collaborate with {sess.tutorName} in a synchronized code environment.
                            </p>
                            <div className="flex items-center gap-3 text-xs text-zinc-400 pt-2">
                              <span className="flex items-center gap-1">
                                <Clock size={13} className="text-emerald-400" /> {sess.timeSlot}
                              </span>
                              <span>•</span>
                              <span>{sess.durationMinutes} Minutes</span>
                              <span>•</span>
                              <span className="text-emerald-400 font-semibold">{sess.dayOfWeek}</span>
                            </div>
                          </div>

                          <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3 flex flex-col justify-between">
                            <div className="space-y-1.5">
                              <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider">
                                Session Readiness
                              </span>
                              <ul className="text-xs text-zinc-400 space-y-1">
                                <li className="flex items-center gap-1.5">
                                  <Check size={12} className="text-emerald-400" /> Video & Audio Synced
                                </li>
                                <li className="flex items-center gap-1.5">
                                  <Check size={12} className="text-emerald-400" /> Real-time Code Editor
                                </li>
                                <li className="flex items-center gap-1.5">
                                  <Check size={12} className="text-emerald-400" /> Whiteboard & Notes
                                </li>
                              </ul>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleLaunchRoom(sess)}
                              className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                            >
                              <Video size={13} />
                              <span>Start Interactive Room</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* OPTION 2: Doubt & Code Snippet */}
                      {activeOption === 'doubt' && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                                <HelpCircle size={14} /> Student Doubt / Question
                              </span>
                              <p className="text-xs text-zinc-300 leading-relaxed">
                                {sess.initialDoubt || 'General concept review and guided coding exercise.'}
                              </p>
                              <div className="pt-2 text-[11px] text-zinc-500">
                                Language Track: <span className="text-zinc-300">{sess.languageTrack}</span>
                              </div>
                            </div>

                            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                              <span className="text-xs font-bold text-teal-400 flex items-center gap-1.5">
                                <Code2 size={14} /> Code Snippet for Debugging
                              </span>
                              {sess.codeSnippet ? (
                                <pre className="p-3 rounded-lg bg-zinc-900 text-emerald-300 font-mono text-[11px] overflow-x-auto leading-relaxed border border-zinc-850 max-h-36">
                                  {sess.codeSnippet}
                                </pre>
                              ) : (
                                <p className="text-xs text-zinc-500 italic">
                                  No code snippet attached. You can paste snippets in the live room code editor.
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* OPTION 3: Tutor Profile */}
                      {activeOption === 'tutor' && (
                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <UserAvatar
                                name={sess.tutorName}
                                size="xl"
                                shape="rounded-2xl"
                                className="ring-2 ring-emerald-500/40"
                              />
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="text-sm font-bold text-white">{sess.tutorName}</h4>
                                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                                    Verified Peer Mentor
                                  </span>
                                </div>
                                <p className="text-xs text-zinc-400">{sess.tutorField}</p>
                                {tutorUser && (
                                  <p className="text-[11px] text-zinc-500">{tutorUser.university}</p>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-3 text-xs">
                              <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                                <div className="font-bold text-amber-400 flex items-center justify-center gap-1">
                                  <Star size={12} className="fill-amber-400" />
                                  <span>{tutorUser?.rating?.toFixed(1) || '4.9'}</span>
                                </div>
                                <span className="text-[10px] text-zinc-500">Rating</span>
                              </div>

                              <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                                <div className="font-bold text-emerald-400">
                                  {tutorUser?.academicProgress?.completedSwapsCount || 12}
                                </div>
                                <span className="text-[10px] text-zinc-500">Sessions</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* OPTION 4: Live Room Tools */}
                      {activeOption === 'tools' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                          <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                            <Video size={16} className="text-emerald-400" />
                            <h5 className="text-xs font-bold text-white">HD Video & Audio</h5>
                            <p className="text-[11px] text-zinc-400">
                              Low-latency WebRTC stream with screen-sharing and audio toggle.
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                            <Code2 size={16} className="text-emerald-400" />
                            <h5 className="text-xs font-bold text-white">Monaco Code Editor</h5>
                            <p className="text-[11px] text-zinc-400">
                              Live syntax highlighting, line numbers, and instant code testing.
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                            <Layers size={16} className="text-emerald-400" />
                            <h5 className="text-xs font-bold text-white">Live Whiteboard</h5>
                            <p className="text-[11px] text-zinc-400">
                              Draw data structures, tree algorithms, and system architecture diagrams.
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                            <MessageSquare size={16} className="text-emerald-400" />
                            <h5 className="text-xs font-bold text-white">Doubt Queue</h5>
                            <p className="text-[11px] text-zinc-400">
                              Mark questions resolved with 1-click and trigger celebration confetti.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ================= MODAL 1: SCHEDULE 1-ON-1 SESSION ================= */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="bg-zinc-950 border border-emerald-500/30 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-[0_0_50px_rgba(16,185,129,0.15)] space-y-6 my-6 max-h-[92vh] overflow-y-auto animate-fadeIn text-white">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                  <Calendar size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Schedule 1-on-1 Live Session</h3>
                  <p className="text-xs text-zinc-400">Pick a peer mentor, recurring schedule, and topics to cover</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="text-zinc-400 hover:text-white text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSession} className="space-y-4 text-xs">
              {/* Tutor Selector */}
              <div className="space-y-1.5">
                <label className="font-bold text-zinc-200">Select Peer Tutor</label>
                <select
                  value={selectedTutorId}
                  onChange={(e) => setSelectedTutorId(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-medium focus:border-emerald-500 outline-none"
                >
                  {users
                    .filter((u) => u.id !== currentUser?.id)
                    .map((tutor) => (
                      <option key={tutor.id} value={tutor.id} className="bg-zinc-900 text-white">
                        {tutor.name} ({tutor.fieldOfStudy}) — Rating: {tutor.rating} ★
                      </option>
                    ))}
                </select>
              </div>

              {/* Schedule Mode: Recurring vs Single */}
              <div className="space-y-1.5">
                <label className="font-bold text-zinc-200">Frequency</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setIsRecurring(true)}
                    className={`p-3 rounded-xl border-2 font-bold text-center transition-all cursor-pointer ${
                      isRecurring
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                        : 'border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    🔁 Weekly Recurring (Recommended)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsRecurring(false)}
                    className={`p-3 rounded-xl border-2 font-bold text-center transition-all cursor-pointer ${
                      !isRecurring
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                        : 'border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    📅 One-Time Session
                  </button>
                </div>
              </div>

              {/* Day & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-bold text-zinc-200">Day(s)</label>
                  <select
                    value={selectedDay}
                    onChange={(e) => setSelectedDay(e.target.value)}
                    className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-emerald-500 outline-none"
                  >
                    <option value="Monday & Thursday" className="bg-zinc-900 text-white">Monday & Thursday</option>
                    <option value="Tuesday & Friday" className="bg-zinc-900 text-white">Tuesday & Friday</option>
                    <option value="Wednesday & Saturday" className="bg-zinc-900 text-white">Wednesday & Saturday</option>
                    <option value="Sunday Intensive" className="bg-zinc-900 text-white">Sunday Intensive</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-zinc-200">Time Slot (60 Mins)</label>
                  <select
                    value={selectedTimeSlot}
                    onChange={(e) => setSelectedTimeSlot(e.target.value)}
                    className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-emerald-500 outline-none"
                  >
                    <option value="5:00 PM - 6:00 PM EST" className="bg-zinc-900 text-white">5:00 PM - 6:00 PM EST</option>
                    <option value="6:00 PM - 7:00 PM EST" className="bg-zinc-900 text-white">6:00 PM - 7:00 PM EST</option>
                    <option value="7:30 PM - 8:30 PM EST" className="bg-zinc-900 text-white">7:30 PM - 8:30 PM EST</option>
                    <option value="9:00 PM - 10:00 PM EST" className="bg-zinc-900 text-white">9:00 PM - 10:00 PM EST</option>
                  </select>
                </div>
              </div>

              {/* Subject & Language */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-bold text-zinc-200">Language Track</label>
                  <select
                    value={sessionLanguage}
                    onChange={(e) => setSessionLanguage(e.target.value)}
                    className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-emerald-500 outline-none"
                  >
                    <option value="Python" className="bg-zinc-900 text-white">Python & AI</option>
                    <option value="Java" className="bg-zinc-900 text-white">Java & Enterprise OOP</option>
                    <option value="SQL" className="bg-zinc-900 text-white">SQL & Databases</option>
                    <option value="C++" className="bg-zinc-900 text-white">C++ & Algorithms</option>
                    <option value="JavaScript" className="bg-zinc-900 text-white">JavaScript & Web</option>
                    <option value="TypeScript" className="bg-zinc-900 text-white">TypeScript</option>
                    <option value="HTML & CSS" className="bg-zinc-900 text-white">HTML & CSS</option>
                    <option value="PHP" className="bg-zinc-900 text-white">PHP & Backend</option>
                    <option value="C#" className="bg-zinc-900 text-white">C# & .NET</option>
                    <option value="C" className="bg-zinc-900 text-white">C Programming</option>
                    <option value="Spoken English" className="bg-zinc-900 text-white">Spoken English & Communication</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-zinc-200">Session Goal / Topic</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Debugging OOP Inheritance or BioPython dataframes"
                    value={sessionTopic}
                    onChange={(e) => setSessionTopic(e.target.value)}
                    className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              {/* Pre-Session Doubt Box */}
              <div className="space-y-1.5">
                <label className="font-bold text-zinc-200">
                  Specific Doubts to Resolve (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe your question or error message so the mentor can prepare..."
                  value={doubtText}
                  onChange={(e) => setDoubtText(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:border-emerald-500 outline-none"
                />
              </div>

              {/* Code Snippet Input */}
              <div className="space-y-1.5">
                <label className="font-bold text-zinc-200 flex items-center gap-1">
                  <Code2 size={13} className="text-emerald-400" /> Paste Code Snippet (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="// Paste relevant code here..."
                  value={doubtCode}
                  onChange={(e) => setDoubtCode(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-900 text-emerald-400 font-mono text-[11px] border border-zinc-800 focus:border-emerald-500 outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 text-zinc-300 font-semibold cursor-pointer border border-zinc-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold shadow-md shadow-emerald-500/20 cursor-pointer transition-all"
                >
                  Confirm & Book Weekly Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= INTERACTIVE LIVE STUDY ROOM (Full Screen Modal) ================= */}
      {activeRoomSession && (
        <div className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col animate-fadeIn">
          {/* Room Top Bar */}
          <div className="h-16 border-b border-slate-800 bg-slate-900/90 px-4 sm:px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Live 1-on-1 Session: {activeRoomSession.topic}
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                    Active Call
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Mentor: {activeRoomSession.tutorName} • Track: {activeRoomSession.languageTrack}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleEndSession}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-lg shadow-rose-600/30 flex items-center gap-1.5"
            >
              <span>End Call & Review Session</span>
            </button>
          </div>

          {/* Main 2-Column Split: Video Stage & Doubt Box Left, Live Chat Right */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            {/* Left: Video Stage Simulation + Doubt Resolution Box (8 Cols) */}
            <div className="lg:col-span-8 p-4 sm:p-6 overflow-y-auto space-y-6">
              {/* Video Call Simulation Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Tutor Feed */}
                <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 aspect-video flex items-center justify-center shadow-lg bg-gradient-to-br from-slate-900 to-slate-950">
                  <div className="flex flex-col items-center gap-2">
                    <UserAvatar
                      name={activeRoomSession.tutorName}
                      size="3xl"
                      shape="rounded-2xl"
                      className="shadow-2xl ring-4 ring-emerald-500/30"
                    />
                    <span className="text-xs text-slate-400 font-medium">Video Feed Active</span>
                  </div>
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-xs font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>{activeRoomSession.tutorName} (Tutor)</span>
                  </div>
                </div>

                {/* Student Feed */}
                <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 aspect-video flex items-center justify-center shadow-lg bg-gradient-to-br from-slate-900 to-slate-950">
                  <div className="flex flex-col items-center gap-2">
                    <UserAvatar
                      name={currentUser?.name || 'Student'}
                      size="3xl"
                      shape="rounded-2xl"
                      className="shadow-2xl ring-4 ring-blue-500/30"
                    />
                    <span className="text-xs text-slate-400 font-medium">Your Camera Active</span>
                  </div>
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-xs font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    <span>{currentUser?.name || 'You'} (Student)</span>
                  </div>
                </div>
              </div>

              {/* ================= DOUBT RESOLUTION BOX ================= */}
              <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <HelpCircle size={18} className="text-amber-400" />
                    <h4 className="text-sm font-bold text-white">Live Doubt Resolution Box</h4>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                      {roomDoubts.filter((d) => d.status !== 'resolved').length} Open Doubts
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddDoubtForm(!showAddDoubtForm)}
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Plus size={14} />
                    <span>Post New Doubt</span>
                  </button>
                </div>

                {/* Add Doubt Sub-Form */}
                {showAddDoubtForm && (
                  <form onSubmit={handleAddDoubt} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 animate-fadeIn">
                    <input
                      type="text"
                      required
                      placeholder="What is your doubt or bug?"
                      value={newDoubtInput}
                      onChange={(e) => setNewDoubtInput(e.target.value)}
                      className="w-full p-3 rounded-xl bg-slate-900 text-white text-xs border border-slate-700"
                    />
                    <textarea
                      rows={2}
                      placeholder="// Optional code snippet causing the issue..."
                      value={newDoubtCodeInput}
                      onChange={(e) => setNewDoubtCodeInput(e.target.value)}
                      className="w-full p-3 rounded-xl bg-slate-900 text-emerald-400 font-mono text-xs border border-slate-700"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddDoubtForm(false)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold"
                      >
                        Submit Doubt
                      </button>
                    </div>
                  </form>
                )}

                {/* Doubts Queue List */}
                <div className="space-y-3">
                  {roomDoubts.map((doubt) => (
                    <div
                      key={doubt.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        doubt.status === 'resolved'
                          ? 'bg-emerald-950/30 border-emerald-800/60'
                          : 'bg-slate-950/80 border-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                doubt.status === 'resolved'
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-amber-500/20 text-amber-300'
                              }`}
                            >
                              {doubt.status}
                            </span>
                            <span className="text-[11px] text-slate-400">{doubt.timestamp}</span>
                          </div>

                          <p className="text-xs sm:text-sm font-medium text-slate-200">{doubt.question}</p>

                          {doubt.codeSnippet && (
                            <pre className="p-3 rounded-xl bg-slate-900 text-emerald-400 text-[11px] font-mono overflow-x-auto border border-slate-800">
                              {doubt.codeSnippet}
                            </pre>
                          )}

                          {doubt.resolutionNote && (
                            <p className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                              <CheckCircle2 size={13} /> {doubt.resolutionNote}
                            </p>
                          )}
                        </div>

                        {doubt.status !== 'resolved' && (
                          <button
                            type="button"
                            onClick={() => handleResolveDoubt(doubt.id)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer shrink-0 flex items-center gap-1"
                          >
                            <Check size={14} />
                            <span>Mark Resolved</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Live Interactive Chat Panel (4 Cols) */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-800 bg-slate-900 flex flex-col h-full">
              {/* Chat Header */}
              <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare size={16} className="text-blue-400" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Live Chat & Code Sharing
                  </h4>
                </div>
                <span className="text-[10px] text-slate-400">2 In Room</span>
              </div>

              {/* Chat Messages Flow */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3.5">
                {chatMessages.map((msg) => {
                  const isTutor = msg.senderRole === 'tutor';
                  return (
                    <div
                      key={msg.id}
                      className={`p-3 rounded-2xl space-y-1.5 ${
                        isTutor
                          ? 'bg-blue-950/60 border border-blue-800/60 text-blue-100'
                          : 'bg-slate-800 text-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="font-bold text-white">{msg.senderName}</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <p className="text-xs leading-relaxed">{msg.text}</p>
                      {msg.codeSnippet && (
                        <pre className="p-2.5 rounded-xl bg-slate-950 text-emerald-400 font-mono text-[10px] overflow-x-auto border border-slate-800">
                          {msg.codeSnippet}
                        </pre>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Chat Input Box */}
              <form onSubmit={handleSendChatMessage} className="p-4 border-t border-slate-800 space-y-2 bg-slate-950">
                {showCodeInputInChat && (
                  <textarea
                    rows={3}
                    placeholder="// Paste snippet into chat..."
                    value={chatCodeText}
                    onChange={(e) => setChatCodeText(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 text-emerald-400 font-mono text-[11px] border border-slate-700"
                  />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCodeInputInChat(!showCodeInputInChat)}
                    className={`p-2 rounded-xl border text-xs cursor-pointer transition-colors ${
                      showCodeInputInChat
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                    title="Toggle code block input"
                  >
                    <Code2 size={16} />
                  </button>

                  <input
                    type="text"
                    placeholder="Type a message or explanation..."
                    value={newMessageText}
                    onChange={(e) => setNewMessageText(e.target.value)}
                    className="flex-1 p-2.5 rounded-xl bg-slate-900 text-white text-xs border border-slate-700 focus:outline-none focus:border-blue-500"
                  />

                  <button
                    type="submit"
                    className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer"
                  >
                    <Send size={15} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 2: POST-SESSION REVIEW FORM ================= */}
      {showReviewModal && completedSessionForReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-950 text-amber-500 mx-auto flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
                Post-Session Review & Feedback
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Rate your 1-on-1 tutoring experience with {completedSessionForReview.tutorName}
              </p>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              {/* Star Rating */}
              <div className="flex flex-col items-center gap-2">
                <span className="font-bold text-slate-700 dark:text-slate-300">Teaching Quality & Clarity</span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingStars(star)}
                      className="p-1 text-2xl transition-transform hover:scale-125 cursor-pointer"
                    >
                      <Star
                        size={28}
                        className={star <= ratingStars ? 'text-amber-400 fill-amber-400' : 'text-slate-300 dark:text-slate-700'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Endorsement Tags */}
              <div className="space-y-2">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">Endorse Mentor Strengths</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Crystal Clear Explanations',
                    'Code Quality Mentor',
                    'Patient with Beginners',
                    'Strong Debugging Skills',
                    'Great Real-World Examples',
                  ].map((tag) => {
                    const isSelected = selectedEndorsementTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleEndorsement(tag)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Written Review */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Review Comments</label>
                <textarea
                  rows={3}
                  required
                  placeholder="What was most helpful during this session? Write a public recommendation..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              {/* Reward Credit Callout */}
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award size={18} className="text-emerald-500" />
                  <span className="font-bold">Peer Learning Reward</span>
                </div>
                <span className="font-mono font-bold text-sm">+2 Credits</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold shadow-lg shadow-blue-500/20 cursor-pointer"
              >
                Submit Review & Claim Credits
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
