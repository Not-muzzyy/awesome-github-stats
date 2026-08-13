/**
 * Currently Learning Card
 *
 * Shows: topics being learned with progress bars,
 * optional streak days counter.
 */

import type { LearningData } from '@/lib/schema';
import type { CardTheme } from '../themes';
import {
  SVGRenderOptions,
  renderHeader,
  renderProgressBar,
  wrapCard,
} from '../renderer';
import { SVG_ICONS, getIconForTopic } from '../icons';

function renderTopicRow(
  name: string,
  progress: number,
  x: number,
  y: number,
  width: number,
  theme: CardTheme,
  index: number,
  iconName?: string
): string {
  const colors = [theme.accent, theme.success, '#8b5cf6', theme.warning, '#ec4899'];
  const color = colors[index % colors.length];
  const barWidth = width - 80;
  const icon = getIconForTopic(iconName || name);

  return `
    <svg x="${x}" y="${y - 12}" width="16" height="16" viewBox="0 0 24 24" fill="${theme.ink}">${icon}</svg>
    <text x="${x + 22}" y="${y}" class="small" fill="${theme.ink}" style="font-weight:500">${name.length > 20 ? name.slice(0, 19) + '…' : name}</text>
    <text x="${x + barWidth + 40}" y="${y}" text-anchor="end" class="small" fill="${color}">${progress}%</text>
    ${renderProgressBar(x, y + 6, barWidth + 20, 6, progress, theme, { color, radius: 3 })}
  `;
}

export function renderLearningCard(data: LearningData, theme: CardTheme): string {
  const width = 340;
  const topicHeight = 36;
  const height = 75 + data.topics.length * topicHeight + (data.streakDays !== undefined ? 30 : 0);

  let content = `
    ${renderHeader(data.title, theme, SVG_ICONS.learning)}
  `;

  if (data.streakDays !== undefined && data.streakDays > 0) {
    content += `
    <!-- Streak Badge -->
    <g transform="translate(${width - 76}, 16)">
      <rect x="0" y="0" width="56" height="20" rx="10" fill="${theme.accent}15" />
      <g transform="translate(6, 2)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="${theme.accent}">
          ${SVG_ICONS.flame}
        </svg>
      </g>
      <text x="36" y="14" text-anchor="middle" class="small" fill="${theme.accent}" style="font-weight:600" dominant-baseline="middle">${data.streakDays}d</text>
    </g>`;
  }

  data.topics.forEach((topic, i) => {
    const ty = 65 + i * topicHeight;
    content += renderTopicRow(
      topic.name,
      topic.progress,
      20,
      ty,
      width - 40,
      theme,
      i,
      topic.icon
    );
  });

  const options: SVGRenderOptions = { width, height, theme, title: data.title };
  return wrapCard(content, options);
}
