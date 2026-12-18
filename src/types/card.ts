export type CardTheme = 'cyberpunk' | 'monochrome' | 'crt' | 'space' | 'glass';

export type AspectRatio = 'social' | 'square' | 'banner';

export interface CardOptions {
  theme: CardTheme;
  aspectRatio: AspectRatio;
  showSparkline: boolean;
  showLanguages: boolean;
  showStack: boolean;
  showAvatar: boolean;
  showMetrics: boolean;
  showGlitchBg: boolean;
  customTagline: string;
}
