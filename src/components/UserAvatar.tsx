import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export interface UserAvatarProps {
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'custom';
  className?: string;
  verified?: boolean;
  showStatus?: boolean;
  status?: 'online' | 'offline' | 'busy';
  shape?: 'rounded-2xl' | 'rounded-xl' | 'rounded-full' | 'rounded-lg';
  fontSize?: string;
  onClick?: () => void;
  title?: string;
}

// Deterministic distinct color gradients based on name/first letter
const COLOR_PALETTES = [
  'bg-gradient-to-br from-blue-600 to-indigo-700 text-white',
  'bg-gradient-to-br from-emerald-600 to-teal-700 text-white',
  'bg-gradient-to-br from-purple-600 to-violet-800 text-white',
  'bg-gradient-to-br from-amber-500 to-orange-600 text-white',
  'bg-gradient-to-br from-rose-600 to-pink-700 text-white',
  'bg-gradient-to-br from-cyan-600 to-blue-700 text-white',
  'bg-gradient-to-br from-indigo-600 to-blue-800 text-white',
  'bg-gradient-to-br from-teal-600 to-emerald-800 text-white',
  'bg-gradient-to-br from-fuchsia-600 to-purple-800 text-white',
  'bg-gradient-to-br from-sky-600 to-indigo-700 text-white',
];

export const UserAvatar: React.FC<UserAvatarProps> = ({
  name,
  size = 'md',
  className = '',
  verified = false,
  showStatus = false,
  status = 'online',
  shape = 'rounded-2xl',
  fontSize,
  onClick,
  title,
}) => {
  const cleanName = (name || 'Student').trim();
  const firstLetter = (cleanName[0] || 'S').toUpperCase();

  // Compute deterministic palette index from string
  const charCodeSum = cleanName.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const colorClass = COLOR_PALETTES[charCodeSum % COLOR_PALETTES.length];

  // Size styling maps
  const sizeClasses = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-14 h-14 text-lg',
    '2xl': 'w-20 h-20 text-2xl',
    '3xl': 'w-24 h-24 text-3xl',
    custom: '',
  };

  const badgeSizes = {
    xs: 'w-2.5 h-2.5 -bottom-0.5 -right-0.5',
    sm: 'w-3 h-3 -bottom-0.5 -right-0.5',
    md: 'w-3.5 h-3.5 -bottom-0.5 -right-0.5',
    lg: 'w-4 h-4 -bottom-1 -right-1',
    xl: 'w-4.5 h-4.5 -bottom-1 -right-1',
    '2xl': 'w-6 h-6 bottom-0 right-0 p-0.5',
    '3xl': 'w-7 h-7 bottom-0.5 right-0.5 p-1',
    custom: 'w-4 h-4 bottom-0 right-0',
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${shape} ${colorClass} ${sizeClasses[size]} ${className} ${onClick ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''}`}
      onClick={onClick}
      title={title || cleanName}
      style={{
        boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
        ...(fontSize ? { fontSize } : {}),
      }}
    >
      <span className="font-black font-serif tracking-tight leading-none">
        {firstLetter}
      </span>

      {/* Verified Student Badge */}
      {verified && (
        <span
          className={`absolute ${badgeSizes[size]} rounded-full bg-blue-600 text-white flex items-center justify-center ring-2 ring-white dark:ring-slate-900 shadow-sm`}
          title="Verified University Student"
        >
          <CheckCircle2 className="w-full h-full p-[1px]" />
        </span>
      )}

      {/* Online/Offline Status Dot (when showStatus is true and not verified) */}
      {!verified && showStatus && (
        <span
          className={`absolute ${badgeSizes[size]} rounded-full ${
            status === 'online'
              ? 'bg-emerald-500'
              : status === 'busy'
              ? 'bg-amber-500'
              : 'bg-slate-400'
          } ring-2 ring-white dark:ring-slate-900`}
        />
      )}
    </div>
  );
};
