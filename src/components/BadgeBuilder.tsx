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

