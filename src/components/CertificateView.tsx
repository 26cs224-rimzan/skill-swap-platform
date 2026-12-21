import React, { useRef, useState } from 'react';
import { EarnedCertificate } from '../data/courseQuizzes';
import {
  Award,
  Download,
  Printer,
  Share2,
  CheckCircle2,
  Sparkles,
  Calendar,
  User,
  GraduationCap,
  ShieldCheck,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CertificateViewProps {
  certificate: EarnedCertificate;
  onClose?: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ certificate, onClose }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyVerification = () => {
    navigator.clipboard.writeText(`SkillSwap Verified Credential: ${certificate.verificationCode} - ${certificate.trackTitle} awarded to ${certificate.studentName}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Canvas rasterization to download crisp PNG
  const handleDownloadPNG = async () => {
    setDownloading(true);
    try {
      // Create offscreen canvas and draw high-res certificate
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1100;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        // Background
        const bgGrad = ctx.createLinearGradient(0, 0, 1600, 1100);
        bgGrad.addColorStop(0, '#0f172a');
        bgGrad.addColorStop(0.5, '#1e293b');
        bgGrad.addColorStop(1, '#0f172a');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 1600, 1100);

        // Gold outer border
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 14;
        ctx.strokeRect(30, 30, 1540, 1040);

        // Inner ornate border
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.strokeRect(50, 50, 1500, 1000);

        // Header Title
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 36px Georgia, serif';
        ctx.fillText('SKILL SWAP ACADEMIC PEER NETWORK', 800, 140);

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('OFFICIAL CERTIFICATE OF TRACK MASTERY & COMPETENCE', 800, 185);

        // Subtitle
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'italic 20px Georgia, serif';
        ctx.fillText('This official credential certifies that', 800, 260);

        // Student Name
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 56px Georgia, serif';
        ctx.fillText(certificate.studentName, 800, 350);

        // Student Details (Age, Major, University)
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '22px sans-serif';
        ctx.fillText(
          `Age: ${certificate.studentAge}  •  Major: ${certificate.studentField}  •  ${certificate.studentUniversity}`,
          800,
          400
        );

        // Achievement Text
        ctx.fillStyle = '#94a3b8';
        ctx.font = '20px Georgia, serif';
        ctx.fillText(
          'has successfully completed all rigorous curriculum milestones, video modules, and final comprehensive examination for',
          800,
          480
        );

        // Completed Track
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.fillText(certificate.trackTitle, 800, 555);

        // Honors & Score Badge
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(`Honors Distinction: ${certificate.grade} (${certificate.scorePercentage}% Final Score)`, 800, 620);

        // Decorative divider
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(300, 670);
        ctx.lineTo(1300, 670);
        ctx.stroke();

        // Footer Metadata & Signatures
        // Date & Verification left
        ctx.textAlign = 'left';
        ctx.fillStyle = '#94a3b8';
        ctx.font = '16px monospace';
        ctx.fillText(`Issued: ${certificate.issuedAt}`, 100, 780);
        ctx.fillText(`Credential ID: ${certificate.verificationCode}`, 100, 810);
        ctx.fillText('Status: Peer-Verified & Cryptographically Signed', 100, 840);

        // Signatures right
        ctx.textAlign = 'right';
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'italic bold 22px Georgia, serif';
        ctx.fillText('Alex Rivera', 1500, 780);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '16px sans-serif';
        ctx.fillText('Skill Swap Academic Committee', 1500, 810);
        ctx.fillText('Peer Mentorship & Learning Council', 1500, 840);

        // Center Seal Circle
        ctx.beginPath();
        ctx.arc(800, 800, 60, 0, 2 * Math.PI);
        ctx.fillStyle = '#0284c7';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#f59e0b';
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 15px sans-serif';
        ctx.fillText('SKILL SWAP', 800, 795);
        ctx.font = '11px sans-serif';
        ctx.fillText('VERIFIED 2026', 800, 815);

        // Export canvas to download link
        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `SkillSwap_Certificate_${certificate.trackTitle.replace(/\s+/g, '_')}_${certificate.studentName.replace(/\s+/g, '_')}.png`;
        link.href = dataUrl;
        link.click();

        try {
          confetti({
            particleCount: 70,
            spread: 80,
            origin: { y: 0.6 },
          });
        } catch (e) {}
      }
    } catch (err) {
      console.error('Failed to export certificate image:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <Award className="text-amber-500" size={24} />
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Official E-Certificate of Mastery
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Verified credential for {certificate.trackTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyVerification}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors cursor-pointer"
          >
            {copiedLink ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            <span>{copiedLink ? 'Copied Link!' : 'Copy Credential'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors cursor-pointer"
          >
            <Printer size={14} />
            <span>Print PDF</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPNG}
            disabled={downloading}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all cursor-pointer"
          >
            <Download size={14} />
            <span>{downloading ? 'Generating PNG...' : 'Download Certificate (PNG)'}</span>
          </button>
        </div>
      </div>

      {/* Styled Visual Certificate Card */}
      <div
        ref={certificateRef}
        id="official-e-certificate"
        className="relative overflow-hidden p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white border-8 border-amber-500/80 shadow-2xl transition-all"
      >
        {/* Subtle decorative background watermarks */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-4 border-2 border-dashed border-sky-400/30 rounded-2xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 text-center space-y-6 max-w-2xl mx-auto">
          {/* Header & Logo */}
          <div className="space-y-1">
            <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-mono uppercase tracking-widest">
              <Sparkles size={13} className="text-amber-400" />
              Skill Swap Academic Certification
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-black tracking-wider text-slate-100 uppercase">
              Certificate of Track Mastery
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 font-serif italic">
            This honors credential is proudly presented to
          </p>

          {/* Student Name */}
          <div className="py-2 border-b-2 border-amber-500/60 inline-block px-8">
            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-100">
              {certificate.studentName}
            </h2>
          </div>

          {/* Student Meta: Age, Field, University */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300 font-medium">
            <span className="flex items-center gap-1">
              <User size={13} className="text-blue-400" /> Age: {certificate.studentAge}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <GraduationCap size={13} className="text-indigo-400" /> {certificate.studentField}
            </span>
            <span>•</span>
            <span className="text-slate-400">{certificate.studentUniversity}</span>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 font-serif max-w-lg mx-auto leading-relaxed">
            for successfully passing the comprehensive final exam, demonstrating rigorous problem-solving competence, and completing all practical milestones in
          </p>

          {/* Track Name */}
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <h3 className="text-lg sm:text-2xl font-bold text-sky-300 font-serif">
              {certificate.trackTitle}
            </h3>
            <div className="mt-1 flex items-center justify-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                Grade: {certificate.grade} ({certificate.scorePercentage}%)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 flex items-center gap-1">
                <CheckCircle2 size={12} /> Verified Passed
              </span>
            </div>
          </div>

          {/* Certificate Footer: Date, Code, Seal */}
          <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
            <div className="space-y-1 text-center sm:text-left">
              <p className="text-[11px] text-slate-400 flex items-center justify-center sm:justify-start gap-1 font-mono">
                <Calendar size={12} /> Date: {certificate.issuedAt}
              </p>
              <p className="text-[11px] text-slate-400 font-mono flex items-center justify-center sm:justify-start gap-1">
                <ShieldCheck size={12} className="text-blue-400" /> ID: {certificate.verificationCode}
              </p>
            </div>

            {/* Official Seal */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 border-2 border-amber-400 flex flex-col items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
              <Award size={20} className="text-amber-300" />
              <span className="text-[8px] font-black uppercase tracking-tighter text-white mt-0.5">
                Skill Swap
              </span>
            </div>

            <div className="text-center sm:text-right space-y-0.5">
              <p className="text-xs font-serif italic text-slate-200">Alex Rivera</p>
              <p className="text-[10px] text-slate-400 font-medium">Peer Academic Council</p>
              <p className="text-[10px] text-blue-400 font-mono">Skill Swap Certified</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
