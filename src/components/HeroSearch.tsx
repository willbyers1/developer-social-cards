import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, KeyRound, Sparkles, ChevronDown, ChevronUp, AlertCircle, ArrowRight } from 'lucide-react';
import { SAMPLE_REPOS, SampleRepo } from '../constants/samples';
import { RateLimitInfo, RepoData } from '../types/github';
import { AppTheme, APP_THEMES } from '../types/theme';
import TextType from './TextType';
import LetterGlitch from './LetterGlitch';

interface HeroSearchProps {
  onSearch: (repoQuery: string) => void;
  isLoading: boolean;
  error: string | null;
  currentRepo: RepoData | null;
  token: string;
  onTokenChange: (token: string) => void;
  rateLimit: RateLimitInfo;
  appTheme?: AppTheme;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  onSearch,
  isLoading,
  error,
  currentRepo,
  token,
  onTokenChange,
  rateLimit,
  appTheme = 'cyberpunk',
}) => {
  const [inputVal, setInputVal] = useState('facebook/react');
  const [showTokenSettings, setShowTokenSettings] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const themeConfig = APP_THEMES[appTheme];

  // Keyboard shortcut '/' to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== inputRef.current && !(document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onSearch(inputVal.trim());
    }
  };

  const handleSelectSample = (sample: SampleRepo) => {
    const query = `${sample.owner}/${sample.repo}`;
    setInputVal(query);
    onSearch(query);
  };

  const resetTimeStr = new Date(rateLimit.reset * 1000).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4">
      {/* Interactive LetterGlitch Ambient Backdrop */}
      <div className="absolute inset-0 -top-2 -bottom-2 rounded-2xl overflow-hidden pointer-events-none opacity-30 z-0">
        <LetterGlitch
          glitchColors={themeConfig.glitchColors}
          baseColor="#1e293b"
          baseOpacity={0.08}
          density={0.7}
          glitchAmount={0.3}
          speed={0.75}
          flow={0.4}
          edgeFade={0.3}
          centerFade={0.65}
          interactive={true}
          cursorRadius={130}
          clickEffect="tear"
        />
      </div>

      <div className="relative z-10">
        {/* Title & Tagline with dynamic TextType */}
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-3 min-h-[4rem] sm:min-h-[4.5rem] flex items-center justify-center flex-wrap gap-x-2">
          <span>Turn your code into</span>
          <span className="inline-block">
            <TextType
              text={[
                'viral showcase cards',
                '2x retina social assets',
                'modern dynamic READMEs',
                'Shields.io badge blocks',
                'open-source traction'
              ]}
              typingSpeed={60}
              pauseDuration={1800}
              deletingSpeed={35}
              deleteMode="backspace"
              typeEffect="fade"
              mistakes={0.12}
              cursorStyle="bar"
              cursorColor="#10b981"
              cursorGlide
              showCursor
              textColors={['#34d399', '#38bdf8', '#a78bfa', '#2dd4bf', '#f59e0b']}
            />
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Transform any public GitHub repository into a high-res social card ready for X & LinkedIn, complete with a modern dynamic README snippet.
        </p>
      </div>

      {/* Main Search Input Form */}
      <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto mb-4">
        <div className="relative flex items-center rounded-xl bg-slate-900/90 border border-slate-700/80 shadow-2xl shadow-emerald-950/20 focus-within:border-emerald-500/70 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all p-1.5">
          <div className="pl-3.5 pr-2 text-slate-400">
            <Search className="w-5 h-5 text-emerald-400/90" />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Enter GitHub Repo (e.g. facebook/react or username/repo)..."
            className="w-full bg-transparent text-sm sm:text-base text-white placeholder-slate-500 font-mono focus:outline-none px-1 py-2"
            autoComplete="off"
            spellCheck="false"
          />
          <div className="flex items-center gap-2 pr-1">
            <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-mono text-slate-400 bg-slate-800 rounded border border-slate-700/60">
              /
            </span>
            <button
              type="submit"
              disabled={isLoading || !inputVal.trim()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shadow-sm shadow-emerald-500/30"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Fetching...</span>
                </>
              ) : (
                <>
                  <span>Generate</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Sample Quick Selectors */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto mb-4 text-xs">
        <span className="text-slate-500 flex items-center gap-1 shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          Try popular:
        </span>
        {SAMPLE_REPOS.map((sample) => (
          <button
            key={sample.displayName}
            onClick={() => handleSelectSample(sample)}
            type="button"
            className="px-2.5 py-1 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors font-mono text-[11px]"
          >
            {sample.displayName}
          </button>
        ))}
      </div>

      {/* Error Alert if search failed */}
      {error && (
        <div className="max-w-2xl mx-auto mb-4 p-3.5 rounded-lg bg-rose-950/40 border border-rose-500/40 text-rose-200 text-xs sm:text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-rose-300">Fetch Failed</p>
            <p className="text-rose-200/90 mt-0.5 leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      {/* Accordion for API Rate Limit & Personal Access Token */}
      <div className="max-w-2xl mx-auto border border-slate-800 rounded-lg overflow-hidden bg-slate-900/40 mb-4">
        <button
          type="button"
          onClick={() => setShowTokenSettings(!showTokenSettings)}
          className="w-full px-4 py-2.5 flex items-center justify-between text-xs text-slate-400 hover:text-slate-200 transition-colors hover:bg-slate-800/40"
        >
          <div className="flex items-center gap-2">
            <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
