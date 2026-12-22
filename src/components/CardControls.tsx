import React from 'react';
import {
  Download,
  Copy,
  Sparkles,
  LayoutTemplate,
  Palette,
  Eye,
  Type,
  Share2,
  Check,
  Loader2,
} from 'lucide-react';
import { CardOptions, CardTheme, AspectRatio } from '../types/card';

interface CardControlsProps {
  options: CardOptions;
  setOptions: React.Dispatch<React.SetStateAction<CardOptions>>;
  onDownloadPng: () => void;
  onCopyImage: () => void;
  isDownloading: boolean;
  isCopying: boolean;
  repoFullName: string;
}

export const CardControls: React.FC<CardControlsProps> = ({
  options,
  setOptions,
  onDownloadPng,
  onCopyImage,
  isDownloading,
  isCopying,
  repoFullName,
}) => {
  const themes: { id: CardTheme; label: string; previewColor: string }[] = [
    { id: 'glass', label: 'Liquid Glass', previewColor: 'bg-purple-500' },
    { id: 'cyberpunk', label: 'Cyberpunk Neon', previewColor: 'bg-emerald-500' },
    { id: 'monochrome', label: 'Minimal Monochrome', previewColor: 'bg-neutral-300' },
    { id: 'crt', label: 'Retro CRT Terminal', previewColor: 'bg-green-500' },
    { id: 'space', label: 'Deep Space', previewColor: 'bg-indigo-500' },
  ];

  const aspectRatios: { id: AspectRatio; label: string; desc: string }[] = [
    { id: 'social', label: 'Twitter / LinkedIn', desc: '1200 × 630' },
    { id: 'square', label: 'Square Post', desc: '1080 × 1080' },
    { id: 'banner', label: 'Profile Banner', desc: '1200 × 420' },
  ];

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-6">
      {/* 1. Theme Selector */}
      <div>
        <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
          <Palette className="w-4 h-4 text-emerald-400" />
          <span>Card Theme</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {themes.map((t) => {
            const isActive = options.theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setOptions((prev) => ({ ...prev, theme: t.id }))}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium border transition-all text-left ${
                  isActive
                    ? 'bg-slate-800 border-emerald-500/80 text-white ring-1 ring-emerald-500/50 shadow-sm'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span className={`w-3 h-3 rounded-full shrink-0 ${t.previewColor}`} />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Aspect Ratio Selector */}
      <div>
        <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
          <LayoutTemplate className="w-4 h-4 text-cyan-400" />
          <span>Aspect Ratio</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {aspectRatios.map((ar) => {
            const isActive = options.aspectRatio === ar.id;
            return (
              <button
                key={ar.id}
                type="button"
                onClick={() => setOptions((prev) => ({ ...prev, aspectRatio: ar.id }))}
                className={`flex flex-col items-center justify-center py-2 px-2 rounded-lg text-xs border transition-all ${
                  isActive
                    ? 'bg-slate-800 border-cyan-500/80 text-white ring-1 ring-cyan-500/50'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span className="font-medium">{ar.label}</span>
                <span className="text-[10px] text-slate-500 font-mono mt-0.5">{ar.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Custom Tagline / Pitch */}
      <div>
        <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
          <Type className="w-4 h-4 text-purple-400" />
          <span>Custom Headline / Marketing Pitch (Optional)</span>
        </label>
        <input
          type="text"
          value={options.customTagline}
          onChange={(e) => setOptions((prev) => ({ ...prev, customTagline: e.target.value }))}
          placeholder="e.g. The fastest, memory-safe database engine built for the edge"
          className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-colors"
        />
        <p className="text-[11px] text-slate-500 mt-1">
          Leave blank to use the official repository description.
        </p>
      </div>

      {/* 4. Display Element Toggles */}
      <div>
        <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
          <Eye className="w-4 h-4 text-teal-400" />
          <span>Card Elements</span>
        </label>
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => setOptions((prev) => ({ ...prev, showSparkline: !prev.showSparkline }))}
            className={`px-3 py-1.5 rounded-lg border transition-colors ${
              options.showSparkline
                ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                : 'bg-slate-950/40 border-slate-800 text-slate-500'
            }`}
          >
            Activity Sparkline: {options.showSparkline ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
