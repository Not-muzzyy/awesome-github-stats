import octicons from '@primer/octicons';
import { BADGES } from '@/lib/badges-data';
import { getTheme } from '@/lib/svg/themes';

function escapeXml(unsafe: string) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case "'": return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

function estimateTextWidth(text: string, fontSize = 12) {
  return text.length * (fontSize * 0.55);
}

export function renderBadgeSvg(id: string, themeName: string, customColor?: string) {
  const theme = getTheme(themeName);
  const badgeDef = BADGES.find((b) => b.id === id);

  const label = escapeXml(badgeDef?.label || id);
  const iconName = badgeDef?.icon || 'issue-opened';
  const colorType = customColor && customColor !== 'default' ? customColor : badgeDef?.color || 'neutral';

  const rawOcticon = (octicons as any)[iconName];
  const fallbackOcticon = (octicons as any)['issue-opened'];
  const octicon = rawOcticon && rawOcticon.heights ? rawOcticon : fallbackOcticon;
  const svgPath = octicon && octicon.heights && octicon.heights['16'] ? octicon.heights['16'].path : fallbackOcticon.heights['16'].path;

  let iconColor = theme.ink;
  switch (colorType) {
    case 'accent': iconColor = theme.accent; break;
    case 'success': iconColor = theme.success; break;
    case 'warning': iconColor = theme.warning; break;
    case 'error': iconColor = theme.error; break;
    case 'neutral': iconColor = theme.inkSecondary; break;
  }

  const iconWidth = 16;
  const paddingX = 10;
  const gap = 6;
  const textWidth = estimateTextWidth(label, 13);
  const totalWidth = paddingX * 2 + iconWidth + gap + textWidth + 6;
  const height = 28;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="${height}" viewBox="0 0 ${totalWidth} ${height}">
    <defs>
      <style>
        .badge-bg {
          fill: ${theme.paper};
          stroke: ${theme.border};
          stroke-width: 1px;
        }
        .badge-icon {
          fill: ${iconColor};
        }
        .badge-text {
          font-family: ${theme.fontFamily};
          font-size: 12.5px;
          font-weight: 600;
          fill: ${theme.ink};
        }
      </style>
    </defs>
    <rect class="badge-bg" x="0.5" y="0.5" width="${totalWidth - 1}" height="${height - 1}" rx="${height / 2}" />
    <g transform="translate(${paddingX}, ${(height - 16) / 2})">
      <svg width="16" height="16" viewBox="0 0 16 16" class="badge-icon">
        ${svgPath}
      </svg>
    </g>
    <text x="${paddingX + iconWidth + gap}" y="18" class="badge-text">${label}</text>
  </svg>`;
}
