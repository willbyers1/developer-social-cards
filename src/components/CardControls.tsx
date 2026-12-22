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
