import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SkillSwapLogo } from './SkillSwapLogo';
import { Volume2, VolumeX, Sparkles, FastForward } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
  autoPlaySound?: boolean;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onComplete,
  autoPlaySound = true,
}) => {
  const [soundEnabled, setSoundEnabled] = useState(autoPlaySound);
  const [phase, setPhase] = useState<'initial' | 'logo-burst' | 'flare' | 'text-reveal' | 'exit'>('initial');
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play cinematic synthesizer sound chord inspired by Netflix Ta-Dum / JioHotstar chord
  const playCinematicSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const now = ctx.currentTime;

      // Deep cinematic sub-bass rumble
      const oscSub = ctx.createOscillator();
      const gainSub = ctx.createGain();
      oscSub.type = 'sine';
      oscSub.frequency.setValueAtTime(55, now); // Low A
      oscSub.frequency.exponentialRampToValueAtTime(32, now + 1.8);
      gainSub.gain.setValueAtTime(0.01, now);
      gainSub.gain.linearRampToValueAtTime(0.35, now + 0.15);
      gainSub.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

      oscSub.connect(gainSub);
      gainSub.connect(ctx.destination);
      oscSub.start(now);
      oscSub.stop(now + 2.3);

      // JioHotstar / Netflix harmonic chime chord (C4, G4, C5, E5)
      const freqs = [261.63, 392.0, 523.25, 659.25, 783.99];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq * 0.98, now + 0.1 + idx * 0.04);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.3 + idx * 0.04);

        gain.gain.setValueAtTime(0.001, now + 0.1 + idx * 0.04);
        gain.gain.linearRampToValueAtTime(0.18 / (idx + 1), now + 0.25 + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

        if (panner) {
          panner.pan.setValueAtTime((idx - 2) * 0.35, now);
          osc.connect(gain);
          gain.connect(panner);
          panner.connect(ctx.destination);
        } else {
          osc.connect(gain);
          gain.connect(ctx.destination);
        }

        osc.start(now + 0.1 + idx * 0.04);
        osc.stop(now + 2.1);
      });
    } catch {
      // Audio context might be restricted before user gesture
    }
  };

  useEffect(() => {
    // Phase 1: Logo burst & sound
    const timer1 = setTimeout(() => {
      setPhase('logo-burst');
      if (soundEnabled) {
        playCinematicSound();
      }
    }, 150);

    // Phase 2: Cinematic light beam & flare
    const timer2 = setTimeout(() => {
      setPhase('flare');
    }, 900);

    // Phase 3: Text reveal & tagline
    const timer3 = setTimeout(() => {
      setPhase('text-reveal');
    }, 1600);

    // Phase 4: Smooth exit transition
    const timer4 = setTimeout(() => {
      setPhase('exit');
    }, 2800);

    // Complete
    const timer5 = setTimeout(() => {
      onComplete();
    }, 3400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [soundEnabled, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        id="netflix-splash-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden select-none"
      >
        {/* Cinematic Backdrop Glow & Ambient Beams */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-600/20 blur-[130px] animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-indigo-500/25 blur-[90px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.85)_80%,rgba(2,6,23,1)_100%)]" />
        </div>

        {/* Top Controls: Sound Toggle & Skip */}
        <div className="absolute top-6 right-6 z-20 flex items-center gap-3">
          <button
            id="splash-sound-toggle"
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) playCinematicSound();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-xs font-medium text-slate-200 transition-all border border-white/10 cursor-pointer"
            title={soundEnabled ? 'Mute cinematic chime' : 'Enable audio chime'}
          >
            {soundEnabled ? <Volume2 size={14} className="text-blue-400" /> : <VolumeX size={14} />}
            <span>{soundEnabled ? 'Audio On' : 'Muted'}</span>
          </button>

          <button
            id="splash-skip-btn"
            type="button"
            onClick={onComplete}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-600/40 hover:bg-blue-600/70 backdrop-blur-md text-xs font-semibold text-white transition-all border border-blue-400/30 cursor-pointer group"
          >
            <span>Skip Intro</span>
            <FastForward size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Central Stage: Logo with 3D Pop & Cinematic Flare */}
        <div className="relative flex flex-col items-center justify-center">
          {/* Light sweep streak */}
          {phase !== 'initial' && (
            <motion.div
              initial={{ x: '-150%', opacity: 0 }}
              animate={{ x: '150%', opacity: [0, 0.8, 0] }}
              transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.2 }}
              className="absolute w-96 h-4 bg-gradient-to-r from-transparent via-blue-400 to-transparent blur-md -rotate-45 pointer-events-none z-10"
            />
          )}

          {/* Logo with motion scale & glow */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0, rotateY: -25 }}
            animate={{
              scale: phase === 'exit' ? 1.15 : phase === 'text-reveal' ? 1 : 1.06,
              opacity: phase === 'exit' ? 0 : 1,
              rotateY: 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 160,
              damping: 18,
              mass: 0.9,
            }}
            className="relative"
          >
            <SkillSwapLogo
              size={180}
              showTagline={false}
              glow={true}
              className="drop-shadow-[0_0_45px_rgba(37,99,235,0.6)]"
            />
          </motion.div>

          {/* Title and Tagline Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{
              opacity: phase === 'text-reveal' || phase === 'flare' ? 1 : 0,
              y: phase === 'text-reveal' || phase === 'flare' ? 0 : 25,
            }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mt-6 z-10 flex flex-col items-center"
          >
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif bg-gradient-to-r from-white via-slate-100 to-blue-300 bg-clip-text text-transparent">
                SKILL SWAP
              </h1>
              <Sparkles className="w-5 h-5 text-blue-400 animate-spin" style={{ animationDuration: '4s' }} />
            </div>

            <p className="mt-2 text-xs sm:text-sm font-semibold tracking-[0.28em] text-blue-400 uppercase">
              Share Skills • Grow Together
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Peer-to-Peer Student Knowledge Network</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom loading bar progress */}
        <div className="absolute bottom-8 w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.8, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400 rounded-full"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
