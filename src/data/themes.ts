export type ThemeId =
  | 'cyber-lapis'
  | 'tokyo-cyberpunk'
  | 'emerald-matrix'
  | 'royal-amethyst'
  | 'kyoto-amber'
  | 'arctic-frost';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  tagline: string;
  isDark: boolean;
  category: 'Futuristic' | 'Neon' | 'Clean Tech' | 'Warm Editorial' | 'Luxury';
  primaryHex: string;
  accentHex: string;
  previewColors: [string, string, string, string];
  cssVariables: {
    bgGradient: string;
    ambientGlow1: string;
    ambientGlow2: string;
    accentGradient: string;
    cardBorder: string;
    badgeBg: string;
    activeNavBg: string;
  };
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'cyber-lapis',
    name: 'Cyber Lapis',
    tagline: 'Deep Sapphire, Neon Cyan & Glass Aurora',
    isDark: true,
    category: 'Futuristic',
    primaryHex: '#3b82f6',
    accentHex: '#06b6d4',
    previewColors: ['#0b132b', '#1c2541', '#3b82f6', '#06b6d4'],
    cssVariables: {
      bgGradient: 'bg-gradient-to-b from-[#0a0f1d] via-[#0f172a] to-[#070b14]',
      ambientGlow1: 'rgba(59, 130, 246, 0.15)',
      ambientGlow2: 'rgba(6, 182, 212, 0.12)',
      accentGradient: 'from-blue-600 via-indigo-600 to-cyan-500',
      cardBorder: 'border-blue-500/20 hover:border-blue-400/40',
      badgeBg: 'bg-blue-500/10 text-cyan-400 border-blue-500/30',
      activeNavBg: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/25',
    },
  },
  {
    id: 'tokyo-cyberpunk',
    name: 'Tokyo Cyberpunk',
    tagline: 'Obsidian Velvet, Hot Fuchsia & Electric Violet',
    isDark: true,
    category: 'Neon',
    primaryHex: '#ec4899',
    accentHex: '#8b5cf6',
    previewColors: ['#12091d', '#220c38', '#ec4899', '#a855f7'],
    cssVariables: {
      bgGradient: 'bg-gradient-to-b from-[#0f0718] via-[#160b24] to-[#0a0410]',
      ambientGlow1: 'rgba(236, 72, 153, 0.18)',
      ambientGlow2: 'rgba(168, 85, 247, 0.15)',
      accentGradient: 'from-pink-500 via-purple-600 to-indigo-500',
      cardBorder: 'border-pink-500/25 hover:border-pink-400/50',
      badgeBg: 'bg-pink-500/10 text-pink-300 border-pink-500/30',
      activeNavBg: 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-pink-500/25',
    },
  },
  {
    id: 'emerald-matrix',
    name: 'Emerald Matrix',
    tagline: 'Nordic Bio-Pine, Mint Glow & Terminal Crisp',
    isDark: true,
    category: 'Clean Tech',
    primaryHex: '#10b981',
    accentHex: '#34d399',
    previewColors: ['#061a14', '#0d2d24', '#10b981', '#34d399'],
    cssVariables: {
      bgGradient: 'bg-gradient-to-b from-[#05140f] via-[#09221a] to-[#030e0b]',
      ambientGlow1: 'rgba(16, 185, 129, 0.16)',
      ambientGlow2: 'rgba(52, 211, 153, 0.12)',
      accentGradient: 'from-emerald-500 via-teal-500 to-cyan-500',
      cardBorder: 'border-emerald-500/25 hover:border-emerald-400/50',
      badgeBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
      activeNavBg: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-emerald-500/25',
    },
  },
  {
    id: 'royal-amethyst',
    name: 'Royal Amethyst',
    tagline: 'Midnight Plum, Iris Lavender & Diamond Crystal',
    isDark: true,
    category: 'Luxury',
    primaryHex: '#8b5cf6',
    accentHex: '#c084fc',
    previewColors: ['#0d0b1e', '#1c173b', '#8b5cf6', '#c084fc'],
    cssVariables: {
      bgGradient: 'bg-gradient-to-b from-[#0a0817] via-[#14102e] to-[#070511]',
      ambientGlow1: 'rgba(139, 92, 246, 0.18)',
      ambientGlow2: 'rgba(192, 132, 252, 0.14)',
      accentGradient: 'from-violet-600 via-purple-600 to-fuchsia-500',
      cardBorder: 'border-violet-500/25 hover:border-violet-400/50',
      badgeBg: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
      activeNavBg: 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-violet-500/25',
    },
  },
  {
    id: 'kyoto-amber',
    name: 'Kyoto Amber',
    tagline: 'Toasted Espresso, Cedar Wood & Golden Honey',
    isDark: true,
    category: 'Warm Editorial',
    primaryHex: '#f59e0b',
    accentHex: '#fbbf24',
    previewColors: ['#18120b', '#2e2114', '#d97706', '#fbbf24'],
    cssVariables: {
      bgGradient: 'bg-gradient-to-b from-[#140e08] via-[#24190e] to-[#0d0905]',
      ambientGlow1: 'rgba(245, 158, 11, 0.16)',
      ambientGlow2: 'rgba(251, 191, 36, 0.12)',
      accentGradient: 'from-amber-500 via-orange-500 to-yellow-500',
      cardBorder: 'border-amber-500/25 hover:border-amber-400/50',
      badgeBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      activeNavBg: 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-amber-500/25',
    },
  },
  {
    id: 'arctic-frost',
    name: 'Arctic Frost',
    tagline: 'Swiss Minimalist, High-Contrast Cobalt & Slate',
    isDark: false,
    category: 'Clean Tech',
    primaryHex: '#2563eb',
    accentHex: '#0284c7',
    previewColors: ['#f8fafc', '#e2e8f0', '#2563eb', '#0284c7'],
    cssVariables: {
      bgGradient: 'bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]',
      ambientGlow1: 'rgba(37, 99, 235, 0.08)',
      ambientGlow2: 'rgba(2, 132, 199, 0.06)',
      accentGradient: 'from-blue-600 via-indigo-600 to-sky-500',
      cardBorder: 'border-slate-200 hover:border-blue-400/60',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
      activeNavBg: 'bg-blue-600 text-white shadow-blue-500/20',
    },
  },
];
