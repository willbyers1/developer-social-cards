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
