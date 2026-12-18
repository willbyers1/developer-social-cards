export type AppTheme = 'cyberpunk' | 'liquidglass' | 'tokyonight' | 'nord' | 'crt' | 'monochrome';

export interface AppThemeConfig {
  id: AppTheme;
  name: string;
  dotColor: string;
  bgCanvas: string;
  cardThemeEquivalent: 'cyberpunk' | 'space' | 'crt' | 'monochrome' | 'glass';
  accentColor: string;
  accentSecondary: string;
  glitchColors: string[];
}

export const APP_THEMES: Record<AppTheme, AppThemeConfig> = {
  liquidglass: {
    id: 'liquidglass',
    name: 'Liquid Glass',
    dotColor: '#a855f7',
    bgCanvas: '#09081a',
    cardThemeEquivalent: 'glass',
    accentColor: '#c084fc',
    accentSecondary: '#60a5fa',
    glitchColors: ['#a855f7', '#818cf8', '#3b82f6', '#ec4899', '#38bdf8'],
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Cyber Emerald',
    dotColor: '#10b981',
    bgCanvas: '#0b0f19',
    cardThemeEquivalent: 'cyberpunk',
    accentColor: '#10b981',
    accentSecondary: '#06b6d4',
    glitchColors: ['#10b981', '#34d399', '#06b6d4', '#818cf8'],
  },
  tokyonight: {
    id: 'tokyonight',
    name: 'Tokyo Night',
    dotColor: '#818cf8',
    bgCanvas: '#070814',
    cardThemeEquivalent: 'space',
    accentColor: '#a855f7',
    accentSecondary: '#38bdf8',
    glitchColors: ['#a855f7', '#818cf8', '#38bdf8', '#c084fc'],
  },
  nord: {
    id: 'nord',
    name: 'Nordic Frost',
    dotColor: '#38bdf8',
    bgCanvas: '#0f172a',
    cardThemeEquivalent: 'cyberpunk',
    accentColor: '#38bdf8',
    accentSecondary: '#34d399',
    glitchColors: ['#38bdf8', '#818cf8', '#34d399', '#93c5fd'],
  },
  crt: {
    id: 'crt',
    name: 'Phosphor CRT',
    dotColor: '#22c55e',
    bgCanvas: '#041308',
    cardThemeEquivalent: 'crt',
    accentColor: '#22c55e',
    accentSecondary: '#4ade80',
    glitchColors: ['#22c55e', '#4ade80', '#16a34a', '#86efac'],
  },
  monochrome: {
    id: 'monochrome',
    name: 'Matte Carbon',
    dotColor: '#e2e8f0',
    bgCanvas: '#121214',
    cardThemeEquivalent: 'monochrome',
    accentColor: '#e2e8f0',
    accentSecondary: '#94a3b8',
    glitchColors: ['#ffffff', '#94a3b8', '#cbd5e1', '#64748b'],
  },
};
