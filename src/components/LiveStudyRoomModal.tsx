import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SwapRequest, User, ChatMessage } from '../types';
import {
  X,
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Send,
  Clock,
  Sparkles,
  BookOpen,
  Code2,
  CheckSquare,
  FileText,
  Share2,
  Users,
} from 'lucide-react';

interface LiveStudyRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  swap: SwapRequest | null;
  currentUser: User;
  onCompleteSession: (swapId: string) => void;
}

export const LiveStudyRoomModal: React.FC<LiveStudyRoomModalProps> = ({
  isOpen,
  onClose,
  swap,
  currentUser,
  onCompleteSession,
}) => {
  if (!isOpen || !swap) return null;

  const peerName = swap.requesterId === currentUser.id ? swap.receiverName : swap.requesterName;
  const peerAvatar = swap.requesterId === currentUser.id ? swap.receiverAvatar : swap.requesterAvatar;
  const peerField = swap.requesterId === currentUser.id ? swap.receiverField : swap.requesterField;

  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [secondsRemaining, setSecondsRemaining] = useState(swap.durationMinutes * 60);
  const [notes, setNotes] = useState(
    `# Skill Swap Collaborative Notes\n- Session: ${swap.skillOffered} ⇄ ${swap.skillRequested}\n- Goal: Understand fundamentals and work through 2 practical examples together.\n\n### Key Takeaways:\n1. Core concepts explained\n2. Real-world application tips\n3. Next steps & practice resources`
  );
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      swapId: swap.id,
      senderId: 'system',
      senderName: 'Skill Swap Bot',
      senderAvatar: '',
      text: `Welcome to your peer exchange! 1st half: focus on ${swap.skillOffered}. 2nd half: switch to ${swap.skillRequested}.`,
      timestamp: 'Just now',
      isSystem: true,
    },
    {
      id: 'msg-2',
      swapId: swap.id,
      senderId: 'peer',
      senderName: peerName,
      senderAvatar: peerAvatar,
      text: `Hey ${currentUser.name.split(' ')[0]}! Ready when you are. Can you hear me clearly?`,
      timestamp: 'Just now',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      swapId: swap.id,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatarUrl,
      text: chatInput.trim(),
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, newMsg]);
    setChatInput('');

    // Simulated peer reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-peer-${Date.now()}`,
          swapId: swap.id,
          senderId: 'peer',
          senderName: peerName,
          senderAvatar: peerAvatar,
          text: `Awesome, added that to our notes! Let's examine this pattern together.`,
          timestamp: 'Just now',
        },
      ]);
    }, 1800);
  };

  return (
    <div
      id="live-study-room-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-hidden"
    >
      <motion.div
        id="live-study-room-content"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative w-full max-w-5xl h-[92vh] bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 text-slate-100 flex flex-col overflow-hidden"
      >
        {/* Room Top Bar */}
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">
                  Live Peer Exchange: {swap.skillOffered} ⇄ {swap.skillRequested}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Encrypted WebRTC
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Collaborating with {peerName} ({peerField})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Session Countdown Timer */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-amber-400">
              <Clock size={14} />
              <span>{formatTime(secondsRemaining)} remaining</span>
            </div>

            <button
              id="close-room-btn"
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Room Main Stage: Left (Video + Shared Notes), Right (Live Chat) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 min-h-0 bg-slate-900">
          {/* Main Left Stage: 2 Video Feeds + Collaborative Notes */}
          <div className="lg:col-span-2 flex flex-col p-4 gap-4 overflow-y-auto">
            {/* Video Streams Grid */}
            <div className="grid grid-cols-2 gap-3 h-52 sm:h-64">
              {/* You Video Container */}
              <div className="relative rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center overflow-hidden group">
                {videoOn ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-xl font-bold">
                    {currentUser.name[0]}
                  </div>
                )}
                <div className="absolute bottom-2 left-2 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-semibold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>You ({currentUser.name.split(' ')[0]})</span>
                </div>
                {!micOn && (
                  <div className="absolute top-2 right-2 p-1.5 rounded-full bg-rose-600 text-white">
                    <MicOff size={12} />
                  </div>
                )}
              </div>

              {/* Peer Video Container */}
              <div className="relative rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center overflow-hidden group">
                <img
                  src={peerAvatar}
                  alt={peerName}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2 left-2 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-semibold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{peerName}</span>
                </div>
                <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-md bg-black/40 text-[10px] text-blue-300">
                  <BookOpen size={11} />
                  <span>Teaching {swap.skillOffered}</span>
                </div>
              </div>
            </div>

            {/* Shared Whiteboard / Collaborative Scratchpad */}
            <div className="flex-1 flex flex-col rounded-2xl bg-slate-950 border border-slate-800 p-3.5 overflow-hidden">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-400">
                  <FileText size={14} />
                  <span>Live Collaborative Study Scratchpad</span>
                </div>
                <span className="text-[10px] text-slate-400">Auto-saved to both student portfolios</span>
              </div>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="flex-1 w-full bg-transparent text-xs sm:text-sm font-mono text-slate-200 resize-none focus:outline-none leading-relaxed"
                placeholder="Type mutual notes, code snippets, formulas, or links here..."
              />
            </div>
          </div>

          {/* Right Column: Live Chat & Resources */}
          <div className="flex flex-col border-t lg:border-t-0 lg:border-l border-slate-800 bg-slate-950/60 p-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Users size={14} className="text-blue-400" />
                Session Chat
              </span>
              <span className="text-[11px] text-emerald-400 font-semibold">● 2 Connected</span>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.isSystem
                      ? 'items-center text-center'
                      : msg.senderId === currentUser.id
                      ? 'items-end'
                      : 'items-start'
                  }`}
                >
                  {msg.isSystem ? (
                    <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-800/60 text-[11px] text-blue-200">
                      {msg.text}
                    </div>
                  ) : (
                    <div
                      className={`max-w-[85%] p-2.5 rounded-2xl text-xs ${
                        msg.senderId === currentUser.id
                          ? 'bg-blue-600 text-white rounded-br-none'
                          : 'bg-slate-800 text-slate-200 rounded-bl-none'
                      }`}
                    >
                      <p className="text-[10px] opacity-70 font-semibold mb-0.5">{msg.senderName}</p>
                      <p>{msg.text}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="pt-2 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask a question or paste link..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMicOn(!micOn)}
              className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                micOn
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                  : 'bg-rose-600 border-rose-500 text-white'
              }`}
              title={micOn ? 'Mute Mic' : 'Unmute Mic'}
            >
              {micOn ? <Mic size={16} /> : <MicOff size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setVideoOn(!videoOn)}
              className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                videoOn
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                  : 'bg-rose-600 border-rose-500 text-white'
              }`}
              title={videoOn ? 'Turn Camera Off' : 'Turn Camera On'}
            >
              {videoOn ? <Video size={16} /> : <VideoOff size={16} />}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onCompleteSession(swap.id);
                onClose();
              }}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <CheckSquare size={15} />
              <span>Complete Session & Claim +2 Credits</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <PhoneOff size={15} />
              <span>Leave Room</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
