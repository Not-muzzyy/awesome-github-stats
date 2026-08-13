/**
 * Gym Streak Card
 *
 * Shows: current streak, longest streak, total workouts,
 * weekly progress as a 7-dot grid, and last workout date.
 */

import type { GymData } from '@/lib/schema';
import type { CardTheme } from '../themes';
import {
  wrapCard,
  renderHeader,
  renderStat,
  type SVGRenderOptions,
} from '../renderer';
import { SVG_ICONS } from '../icons';

function renderWeeklyDots(
  x: number,
  y: number,
  progress: boolean[],
  theme: CardTheme
): string {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const dotSize = 14;
  const gap = 6;

  return days
    .map((day, i) => {
      const dx = x + i * (dotSize + gap);
      const active = progress[i] ?? false;
      return `
      <rect x="${dx}" y="${y}" width="${dotSize}" height="${dotSize}" rx="3"
        fill="${active ? theme.success : theme.paperSecondary}"
        stroke="${active ? theme.success : theme.border}" stroke-width="1" />
      <text x="${dx + dotSize / 2}" y="${y + dotSize + 12}" text-anchor="middle" class="small" fill="${theme.inkSecondary}">${day}</text>
    `;
    })
    .join('');
}

function renderStreakFire(x: number, y: number, theme: CardTheme): string {
  return `
    <g transform="translate(${x}, ${y})">
      <path d="M8 0C8 0 3 5.5 3 9.5C3 12 5.2 14 8 14C10.8 14 13 12 13 9.5C13 5.5 8 0 8 0Z" 
        fill="${theme.accent}" opacity="0.9"/>
      <path d="M8 4C8 4 5.5 7.5 5.5 9.5C5.5 11 6.6 12 8 12C9.4 12 10.5 11 10.5 9.5C10.5 7.5 8 4 8 4Z" 
        fill="${theme.paper}" opacity="0.6"/>
    </g>
  `;
}

export function renderGymCard(data: GymData, theme: CardTheme): string {
  const width = 340;
  const height = 195;

  const weekly = data.weeklyProgress || new Array(7).fill(false);
  const completedDays = weekly.filter(Boolean).length;

  const content = `
    ${renderHeader(data.title, theme, SVG_ICONS.gym)}

    ${renderStreakFire(290, 14, theme)}
    <text x="310" y="28" text-anchor="middle" class="value" fill="${theme.accent}">${data.currentStreak}</text>

    ${renderStat('Current Streak', `${data.currentStreak} days`, 20, 62, theme, { valueColor: theme.accent })}
    ${renderStat('Longest', `${data.longestStreak} days`, 140, 62, theme)}
    ${renderStat('Total', `${data.totalWorkouts}`, 250, 62, theme)}

    <!-- Weekly progress -->
    <text x="20" y="108" class="label" fill="${theme.inkSecondary}">This Week (${completedDays}/${data.weeklyGoal})</text>
    ${renderWeeklyDots(20, 116, weekly, theme)}

    ${data.lastWorkout ? `<text x="20" y="${height - 22}" class="small" fill="${theme.inkSecondary}">Last workout: ${data.lastWorkout}</text>` : ''}
  `;

  const options: SVGRenderOptions = { width, height, theme, title: data.title };
  return wrapCard(content, options);
}
