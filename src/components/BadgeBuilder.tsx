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

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {badges.map((b) => (
          <div
            key={b.name}
            className="flex items-center justify-between gap-4 p-4 rounded-lg bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors"
          >
            <div className="space-y-2 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-200">{b.name}</span>
                <span className="text-[10px] text-slate-500 font-mono">· {b.category}</span>
              </div>
              <div className="pt-1">
                <img src={b.imgUrl} alt={b.name} className="h-6 object-contain" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 shrink-0">
              <button
                onClick={() => handleCopyMarkdown(b)}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700/60 transition-colors"
              >
                {copiedKey === b.name + '-md' ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3 text-slate-400" />
                )}
                <span>Markdown</span>
              </button>
              <button
                onClick={() => handleCopyHtml(b)}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800/60 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700/40 transition-colors"
              >
                {copiedKey === b.name + '-html' ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3 text-slate-400" />
                )}
                <span>HTML</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
