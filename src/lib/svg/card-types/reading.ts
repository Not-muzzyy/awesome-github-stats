/**
 * Reading / Anime Progress Card
 *
 * Shows: books read vs goal (progress ring), current book + progress bar,
 * pages read, and optional anime stats.
 */

import type { ReadingData } from '@/lib/schema';
import type { CardTheme } from '../themes';
import {
  wrapCard,
  renderHeader,
  renderStat,
  renderProgressRing,
  renderProgressBar,
  type SVGRenderOptions,
} from '../renderer';
import { SVG_ICONS } from '../icons';

export function renderReadingCard(data: ReadingData, theme: CardTheme): string {
  const width = 340;
  const hasAnime = data.animeWatched !== undefined && data.animeGoal !== undefined;
  const height = hasAnime ? 210 : 185;

  const bookPct = Math.min(100, (data.booksRead / data.booksGoal) * 100);

  let content = `
    ${renderHeader(data.title, theme, SVG_ICONS.reading)}

    <!-- Progress ring -->
    ${renderProgressRing(55, 85, 24, bookPct, theme, { strokeWidth: 5 })}
    <text x="55" y="89" text-anchor="middle" class="value" fill="${theme.ink}" style="font-size:12px">${data.booksRead}/${data.booksGoal}</text>

    ${renderStat('Books Read', `${data.booksRead} of ${data.booksGoal}`, 100, 62, theme, { valueColor: theme.accent })}
  `;

  if (data.pagesRead !== undefined) {
    content += renderStat('Pages', data.pagesRead.toLocaleString(), 240, 62, theme);
  }

  if (data.currentBook) {
    const progressY = 120;
    content += `
      <text x="20" y="${progressY}" class="label" fill="${theme.inkSecondary}">Currently Reading</text>
      <text x="20" y="${progressY + 16}" class="small" fill="${theme.ink}" style="font-weight:500">${data.currentBook.length > 38 ? data.currentBook.slice(0, 37) + '…' : data.currentBook}</text>
    `;

    if (data.currentProgress !== undefined) {
      content += `
        ${renderProgressBar(20, progressY + 24, width - 40, 6, data.currentProgress, theme)}
        <text x="${width - 20}" y="${progressY + 16}" text-anchor="end" class="small" fill="${theme.accent}">${data.currentProgress}%</text>
      `;
    }
  }

  if (hasAnime) {
    const animeY = 175;
    const animePct = Math.min(100, ((data.animeWatched ?? 0) / (data.animeGoal ?? 1)) * 100);
    content += `
      <line x1="20" y1="${animeY - 15}" x2="${width - 20}" y2="${animeY - 15}" stroke="${theme.border}" stroke-width="1" />
      <g transform="translate(19, ${animeY - 13})">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="${theme.inkSecondary}">
          ${SVG_ICONS.clapper}
        </svg>
      </g>
      <text x="40" y="${animeY}" class="small" fill="${theme.inkSecondary}">Anime</text>
      <text x="40" y="${animeY + 17}" class="value" fill="${theme.ink}">${data.animeWatched} / ${data.animeGoal}</text>
      ${renderProgressBar(100, animeY + 11, 115, 6, animePct, theme, { color: theme.accent, radius: 3 })}
    `;
  }

  const options: SVGRenderOptions = { width, height, theme, title: data.title };
  return wrapCard(content, options);
}
