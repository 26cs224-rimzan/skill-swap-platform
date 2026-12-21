import React from 'react';
import { THEME_OPTIONS, ThemeId, ThemeOption } from '../data/themes';
import { Palette, Check, Sparkles, X, Sun, Moon, Zap, Layers } from 'lucide-react';

interface ThemeSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeThemeId: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
}

export const ThemeSelectorModal: React.FC<ThemeSelectorModalProps> = ({
  isOpen,
  onClose,
  activeThemeId,
  onSelectTheme,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        id="theme-selector-modal"
        className="relative w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
              <Palette size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white font-display">
                  Visual Aesthetic & Themes
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-bold uppercase tracking-wider">
                  6 Styles
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Personalize your student learning workspace with custom colorways & ambient glows.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Theme Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {THEME_OPTIONS.map((theme: ThemeOption) => {
            const isSelected = activeThemeId === theme.id;

            return (
              <div
                key={theme.id}
                onClick={() => onSelectTheme(theme.id)}
                className={`group relative p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between overflow-hidden ${
                  isSelected
                    ? 'border-indigo-500 bg-slate-800/90 shadow-xl shadow-indigo-500/10 ring-2 ring-indigo-500/30'
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-850'
                }`}
              >
                {/* Visual Color Palette Swatches */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/70 border border-slate-800">
                    {theme.previewColors.map((hex, idx) => (
                      <span
                        key={idx}
                        className="w-5 h-5 rounded-lg shadow-inner"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-semibold flex items-center gap-1">
                      {theme.isDark ? <Moon size={11} className="text-indigo-400" /> : <Sun size={11} className="text-amber-400" />}
                      {theme.category}
                    </span>
                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/30">
                        <Check size={14} strokeWidth={3} />
                      </span>
                    )}
                  </div>
                </div>

                {/* Theme Name & Tagline */}
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-2">
                    <span>{theme.name}</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {theme.tagline}
                  </p>
                </div>

                {/* Mini Visual Preview Pill */}
                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Sparkles size={12} className="text-amber-400" />
                    <span>Dynamic Mesh Glow</span>
                  </div>

                  <button
                    type="button"
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-300 group-hover:bg-slate-700'
                    }`}
                  >
                    {isSelected ? 'Active' : 'Apply'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Selected themes automatically persist across your browser sessions.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-md shadow-indigo-500/20"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
