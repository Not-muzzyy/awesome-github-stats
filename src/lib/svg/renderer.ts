/**
 * Core SVG Renderer
 *
 * Builds self-contained SVG strings for GitHub README embedding.
 * Uses moai-tool-svg patterns: viewBox coordinate system, <defs> for
 * gradients/filters, <text> for labels, <rect>/<circle> for data viz.
 *
 * GitHub Camo proxy constraints:
 * - No <script>, no <foreignObject>, no external <image>
 * - Fonts must be inlined via <style> inside SVG
 * - All images as base64 data URIs
 * - Pure SVG 1.1 only
 */

import { type CardTheme } from './themes';

export interface SVGRenderOptions {
  width: number;
  height: number;
  theme: CardTheme;
  title: string;
  icon?: string;
}

/** Escape XML special characters in text content */
function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** Build the embedded font <style> block for self-contained SVGs */
function buildFontStyle(fontFamily: string): string {
  // We inline a minimal CSS font-family declaration.
  // For full base64 font embedding, see fonts.ts
  return `
    <style>
      * { font-family: ${fontFamily}; }
      .display { font-family: ${fontFamily}; font-weight: 600; }
      .mono { font-family: 'Courier New', monospace; }
      .label { font-size: 11px; fill-opacity: 0.7; }
      .value { font-size: 14px; font-weight: 600; }
      .title { font-size: 14px; font-weight: 700; letter-spacing: -0.01em; }
      .subtitle { font-size: 11px; fill-opacity: 0.55; }
      .small { font-size: 10px; }
      .icon-text { font-size: 16px; }
    </style>
  `;
}

/** Create the card header bar with icon and title */
export function renderHeader(
  title: string,
  theme: CardTheme,
  iconPath: string,
  y: number = 28
): string {
  return `
    <g transform="translate(16, ${y - 17})">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="${theme.accent}">
        ${iconPath}
      </svg>
    </g>
    <text x="44" y="${y}" class="title" fill="${theme.ink}">${escapeXml(title)}</text>
  `;
}

/** Create a stat block (label + value) */
export function renderStat(
  label: string,
  value: string | number,
  x: number,
  y: number,
  theme: CardTheme,
  options?: { valueColor?: string; small?: boolean }
): string {
  const valueColor = options?.valueColor || theme.ink;
  const labelY = y;
  const valueY = y + 18;
  return `
    <text x="${x}" y="${labelY}" class="label" fill="${theme.inkSecondary}">${escapeXml(label)}</text>
    <text x="${x}" y="${valueY}" class="value" fill="${valueColor}">${escapeXml(String(value))}</text>
  `;
}

/** Create a horizontal progress bar */
export function renderProgressBar(
  x: number,
  y: number,
  width: number,
  height: number,
  progress: number,
  theme: CardTheme,
  options?: { color?: string; radius?: number }
): string {
  const pct = Math.max(0, Math.min(100, progress));
  const fillWidth = (width * pct) / 100;
  const color = options?.color || theme.accent;
  const r = options?.radius ?? 4;

  return `
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${theme.paperSecondary}" />
    <rect x="${x}" y="${y}" width="${Math.max(r * 2, fillWidth)}" height="${height}" rx="${r}" fill="${color}">
      <title>${pct.toFixed(0)}%</title>
    </rect>
  `;
}

/** Create a progress ring (circular) */
export function renderProgressRing(
  cx: number,
  cy: number,
  radius: number,
  progress: number,
  theme: CardTheme,
  options?: { strokeWidth?: number; color?: string }
): string {
  const pct = Math.max(0, Math.min(100, progress));
  const sw = options?.strokeWidth ?? 4;
  const color = options?.color || theme.accent;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (circumference * pct) / 100;

  return `
    <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${theme.paperSecondary}" stroke-width="${sw}" />
    <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${color}" stroke-width="${sw}"
      stroke-dasharray="${circumference.toFixed(2)}"
      stroke-dashoffset="${offset.toFixed(2)}"
      stroke-linecap="round"
      transform="rotate(-90 ${cx} ${cy})">
      <title>${pct.toFixed(0)}%</title>
    </circle>
  `;
}

/** Create a mini bar chart (for weekly data etc.) */
export function renderBarChart(
  x: number,
  y: number,
  width: number,
  height: number,
  values: number[],
  theme: CardTheme,
  options?: { activeColor?: string; inactiveColor?: string; gap?: number }
): string {
  if (values.length === 0) return '';
  const gap = options?.gap ?? 3;
  const barWidth = (width - gap * (values.length - 1)) / values.length;
  const max = Math.max(...values, 1);
  const activeColor = options?.activeColor || theme.accent;
  const inactiveColor = options?.inactiveColor || theme.paperSecondary;

  return values
    .map((v, i) => {
      const barHeight = Math.max(2, (v / max) * height);
      const bx = x + i * (barWidth + gap);
      const by = y + height - barHeight;
      const color = v > 0 ? activeColor : inactiveColor;
      return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${barHeight.toFixed(1)}" rx="2" fill="${color}" opacity="${v > 0 ? 1 : 0.4}"/>`;
    })
    .join('\n    ');
}

/** Wrap content in a complete SVG card shell */
export function wrapCard(
  content: string,
  options: SVGRenderOptions
): string {
  const { width, height, theme, title } = options;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <title>${escapeXml(title)}</title>
  <desc>Awesome GitHub Stats card: ${escapeXml(title)}</desc>

  <defs>
    <linearGradient id="card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.paper}" />
      <stop offset="100%" stop-color="${theme.paperSecondary}" />
    </linearGradient>
    <filter id="card-shadow" x="-4%" y="-4%" width="108%" height="112%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
      <feOffset in="blur" dx="0" dy="1" result="offsetBlur" />
      <feFlood flood-color="${theme.ink}" flood-opacity="0.08" result="color"/>
      <feComposite in="color" in2="offsetBlur" operator="in" result="shadow"/>
      <feMerge>
        <feMergeNode in="shadow" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  ${buildFontStyle(theme.fontFamily)}

  <!-- Card background -->
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="8" fill="url(#card-bg)" stroke="${theme.border}" stroke-width="1" filter="url(#card-shadow)" />

  <!-- Header rule -->
  <line x1="20" y1="42" x2="${width - 20}" y2="42" stroke="${theme.border}" stroke-width="1" />

  <!-- Card content -->
  ${content}

  <!-- Footer -->
  <text x="${width - 20}" y="${height - 10}" text-anchor="end" class="small" fill="${theme.inkSecondary}" opacity="0.4">awesome-github-stats</text>
</svg>`;
}
