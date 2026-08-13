/**
 * Gaming Hours Card
 *
 * Shows: total gaming hours, current game + playtime,
 * top games as a horizontal bar chart.
 * Supports Steam API data when steamId is provided.
 */

import type { GamingData } from '@/lib/schema';
import type { CardTheme } from '../themes';
import {
  wrapCard,
  renderHeader,
  renderStat,
  renderBarChart,
  type SVGRenderOptions,
} from '../renderer';
import { SVG_ICONS } from '../icons';

function renderGameBar(
  name: string,
  hours: number,
  maxHours: number,
  x: number,
  y: number,
  width: number,
  theme: CardTheme,
  index: number
): string {
  const barWidth = Math.max(8, (hours / maxHours) * (width - 100));
  const colors = [theme.accent, theme.success, theme.warning, '#8b5cf6', '#ec4899'];
  const color = colors[index % colors.length];

  return `
    <text x="${x}" y="${y}" class="small" fill="${theme.inkSecondary}">${name.length > 18 ? name.slice(0, 17) + '…' : name}</text>
    <rect x="${x}" y="${y + 4}" width="${width - 60}" height="6" rx="3" fill="${theme.paperSecondary}" />
    <rect x="${x}" y="${y + 4}" width="${Math.max(6, barWidth)}" height="6" rx="3" fill="${color}" />
    <text x="${width - 40 + x}" y="${y + 10}" class="small" fill="${theme.ink}" text-anchor="end">${hours.toFixed(0)}h</text>
  `;
}

function renderGamepadIcon(x: number, y: number, theme: CardTheme): string {
  return `
    <g transform="translate(${x}, ${y}) scale(0.7)">
      <rect x="2" y="4" width="20" height="12" rx="4" fill="none" stroke="${theme.accent}" stroke-width="1.5"/>
      <circle cx="8" cy="10" r="1.5" fill="${theme.accent}"/>
      <circle cx="16" cy="10" r="1.5" fill="${theme.accent}"/>
      <line x1="11" y1="7" x2="13" y2="7" stroke="${theme.accent}" stroke-width="1" stroke-linecap="round"/>
    </g>
  `;
}

export function renderGamingCard(data: GamingData, theme: CardTheme): string {
  const topGames = data.topGames || [];
  const height = 120 + Math.max(topGames.length * 26, 40);
  const width = 340;

  const maxHours = Math.max(...topGames.map((g) => g.hours), data.currentGameHours || 1, 1);

  let content = `
    ${renderHeader(data.title, theme, SVG_ICONS.gaming)}
    ${renderGamepadIcon(295, 16, theme)}

    ${renderStat('Total Hours', `${data.totalHours.toLocaleString()}h`, 20, 62, theme, { valueColor: theme.accent })}
  `;

  if (data.currentGame) {
    content += renderStat(
      'Now Playing',
      data.currentGame,
      140,
      62,
      theme,
      { valueColor: theme.success }
    );
  }

  if (data.currentGameHours !== undefined) {
    content += renderStat('Session', `${data.currentGameHours}h`, 260, 62, theme);
  }

  if (topGames.length > 0) {
    content += `<text x="20" y="108" class="label" fill="${theme.inkSecondary}">Top Games</text>`;
    topGames.forEach((game, i) => {
      content += renderGameBar(game.name, game.hours, maxHours, 20, 120 + i * 26, width - 40, theme, i);
    });
  } else {
    // Show a simple bar chart placeholder
    const sampleValues = [8, 12, 5, 15, 3, 10, 7];
    content += `
      <text x="20" y="108" class="label" fill="${theme.inkSecondary}">Weekly Activity</text>
      ${renderBarChart(20, 118, width - 40, 40, sampleValues, theme)}
    `;
  }

  if (data.steamId) {
    content += `<text x="${width - 20}" y="28" text-anchor="end" class="small" fill="${theme.accent}">Steam</text>`;
  }

  const options: SVGRenderOptions = { width, height, theme, title: data.title };
  return wrapCard(content, options);
}
