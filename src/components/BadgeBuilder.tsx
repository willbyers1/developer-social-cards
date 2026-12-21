import React, { useState } from 'react';
import { Shield, Copy, Check, ExternalLink } from 'lucide-react';
import { RepoData } from '../types/github';

interface BadgeBuilderProps {
  data: RepoData;
  onCopySuccess: (badgeName: string) => void;
}

interface BadgeItem {
  name: string;
  category: string;
  imgUrl: string;
  linkUrl: string;
}

export const BadgeBuilder: React.FC<BadgeBuilderProps> = ({ data, onCopySuccess }) => {
  const { repo } = data;
  const [style, setStyle] = useState<'for-the-badge' | 'flat' | 'flat-square' | 'plastic'>('for-the-badge');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const badges: BadgeItem[] = [
    {
      name: 'GitHub Stars',
      category: 'Social Proof',
      imgUrl: `https://img.shields.io/github/stars/${repo.full_name}?style=${style}&logo=github&color=emerald`,
      linkUrl: `https://github.com/${repo.full_name}/stargazers`,
    },
    {
      name: 'GitHub Forks',
      category: 'Social Proof',
      imgUrl: `https://img.shields.io/github/forks/${repo.full_name}?style=${style}&logo=github&color=cyan`,
      linkUrl: `https://github.com/${repo.full_name}/network/members`,
    },
    {
      name: 'Open Issues',
      category: 'Maintenance',
      imgUrl: `https://img.shields.io/github/issues/${repo.full_name}?style=${style}&color=rose`,
      linkUrl: `https://github.com/${repo.full_name}/issues`,
    },
    {
      name: 'License',
      category: 'Legal',
      imgUrl: `https://img.shields.io/github/license/${repo.full_name}?style=${style}&color=blue`,
      linkUrl: `https://github.com/${repo.full_name}/blob/${repo.default_branch}/LICENSE`,
    },
    {
      name: 'Last Commit',
      category: 'Activity',
      imgUrl: `https://img.shields.io/github/last-commit/${repo.full_name}?style=${style}&color=purple`,
      linkUrl: `https://github.com/${repo.full_name}/commits`,
    },
    {
      name: 'Repo Size',
      category: 'Metrics',
      imgUrl: `https://img.shields.io/github/repo-size/${repo.full_name}?style=${style}&color=teal`,
      linkUrl: `https://github.com/${repo.full_name}`,
    },
    {
      name: 'Top Language',
      category: 'Language',
      imgUrl: `https://img.shields.io/github/languages/top/${repo.full_name}?style=${style}&color=orange`,
      linkUrl: `https://github.com/${repo.full_name}`,
    },
    {
      name: 'Release Version',
      category: 'Release',
      imgUrl: `https://img.shields.io/github/v/release/${repo.full_name}?style=${style}&color=success`,
      linkUrl: `https://github.com/${repo.full_name}/releases`,
    },
  ];

  const handleCopyMarkdown = (badge: BadgeItem) => {
    const md = `[![${badge.name}](${badge.imgUrl})](${badge.linkUrl})`;
    navigator.clipboard.writeText(md);
    setCopiedKey(badge.name + '-md');
    onCopySuccess(`${badge.name} Markdown`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCopyHtml = (badge: BadgeItem) => {
    const html = `<a href="${badge.linkUrl}"><img src="${badge.imgUrl}" alt="${badge.name}" /></a>`;
    navigator.clipboard.writeText(html);
    setCopiedKey(badge.name + '-html');
    onCopySuccess(`${badge.name} HTML`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden shadow-xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span>Dynamic Badge Studio</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            1-click copy individual dynamic SVG badges to embed in your documentation or website.
          </p>
        </div>

        {/* Style Selector */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
          <span className="text-slate-500 px-2">Style:</span>
          {(['for-the-badge', 'flat', 'flat-square', 'plastic'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStyle(s)}
              className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                style === s
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

