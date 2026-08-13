/**
 * SVG Card Themes
 * 
 * 5 built-in themes for life-stats cards.
 * All colours in hex for SVG compatibility (derived from OKLCH design tokens).
 */

export interface CardTheme {
  name: string;
  paper: string;
  paperSecondary: string;
  ink: string;
  inkSecondary: string;
  accent: string;
  accentSubtle: string;
  success: string;
  warning: string;
  error: string;
  border: string;
  fontFamily: string;
  fontFamilyMono: string;
}

export const themes: Record<string, CardTheme> = {
  default: {
    name: 'Default',
    paper: '#f8f9fc',
    paperSecondary: '#eef0f5',
    ink: '#1a1d2e',
    inkSecondary: '#5c6070',
    accent: '#3b5bdb',
    accentSubtle: '#dbe4ff',
    success: '#2b9348',
    warning: '#cc8b00',
    error: '#c92a2a',
    border: '#d5d8e0',
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    fontFamilyMono: "'JetBrains Mono', 'Fira Code', monospace",
  },

  dark: {
    name: 'Dark',
    paper: '#0d1117',
    paperSecondary: '#161b22',
    ink: '#e6edf3',
    inkSecondary: '#8b949e',
    accent: '#58a6ff',
    accentSubtle: '#1a2332',
    success: '#3fb950',
    warning: '#d29922',
    error: '#f85149',
    border: '#30363d',
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    fontFamilyMono: "'JetBrains Mono', 'Fira Code', monospace",
  },

  cobalt: {
    name: 'Cobalt',
    paper: '#f4f6fb',
    paperSecondary: '#e8ecf4',
    ink: '#1a2040',
    inkSecondary: '#4a5280',
    accent: '#2b4acb',
    accentSubtle: '#d0daff',
    success: '#1a8a3e',
    warning: '#b87900',
    error: '#c41d1d',
    border: '#ccd2e0',
    fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif",
    fontFamilyMono: "'JetBrains Mono', 'Fira Code', monospace",
  },

  terminal: {
    name: 'Terminal',
    paper: '#0a0e14',
    paperSecondary: '#111820',
    ink: '#b3f0b3',
    inkSecondary: '#5c8a5c',
    accent: '#00ff88',
    accentSubtle: '#0a1f14',
    success: '#00ff88',
    warning: '#ffcc00',
    error: '#ff4444',
    border: '#1a2a20',
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    fontFamilyMono: "'JetBrains Mono', 'Fira Code', monospace",
  },

  warm: {
    name: 'Warm',
    paper: '#fdf8f4',
    paperSecondary: '#f5ebe0',
    ink: '#2d1f14',
    inkSecondary: '#7a6555',
    accent: '#c4652a',
    accentSubtle: '#fae5d3',
    success: '#3a7d44',
    warning: '#c49000',
    error: '#b83220',
    border: '#e0d5c8',
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    fontFamilyMono: "'JetBrains Mono', 'Fira Code', monospace",
  },
};

export function getTheme(name: string): CardTheme {
  return themes[name] || themes.default;
}
