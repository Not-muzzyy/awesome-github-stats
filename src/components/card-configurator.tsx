'use client';

/**
 * Card Configurator
 *
 * Interactive form that lets users configure card data,
 * pick a theme, and see a live SVG preview. Generates
 * the embed snippet for copy-paste into README.
 */

import { useState, useMemo, useEffect } from 'react';
import { SVG_ICONS } from '@/lib/svg/icons';

type CardType = 'gym' | 'gaming' | 'reading' | 'learning';
type ThemeName = 'default' | 'dark' | 'cobalt' | 'terminal' | 'warm';

interface CardConfig {
  type: CardType;
  theme: ThemeName;
  data: Record<string, any>;
}

const CARD_TYPE_INFO: Record<CardType, { label: string; icon: string; description: string }> = {
  gym: {
    label: 'Gym Streak',
    icon: SVG_ICONS.flame,
    description: 'Track your workout streak and weekly progress',
  },
  gaming: {
    label: 'Gaming Stats',
    icon: SVG_ICONS.gaming,
    description: 'Show your gaming hours and top games',
  },
  reading: {
    label: 'Reading Progress',
    icon: SVG_ICONS.reading,
    description: 'Books read, current book, and anime progress',
  },
  learning: {
    label: 'Currently Learning',
    icon: SVG_ICONS.learning,
    description: 'Topics you\'re studying with progress bars',
  },
};

const THEMES: Record<ThemeName, { label: string; swatch: string }> = {
  default: { label: 'Default', swatch: '#f8f9fc' },
  dark: { label: 'Dark', swatch: '#0d1117' },
  cobalt: { label: 'Cobalt', swatch: '#f4f6fb' },
  terminal: { label: 'Terminal', swatch: '#0a0e14' },
  warm: { label: 'Warm', swatch: '#fdf8f4' },
};

const DEFAULT_DATA: Record<CardType, Record<string, any>> = {
  gym: {
    type: 'gym',
    title: 'Gym Streak',
    currentStreak: 14,
    longestStreak: 45,
    totalWorkouts: 312,
    lastWorkout: '2 hours ago',
    weeklyGoal: 5,
    weeklyProgress: [true, true, false, true, true, false, false],
  },
  gaming: {
    type: 'gaming',
    title: 'Gaming Stats',
    totalHours: 2847,
    currentGame: 'Elden Ring',
    currentGameHours: 3.5,
    topGames: [
      { name: 'Elden Ring', hours: 342 },
      { name: "Baldur's Gate 3", hours: 280 },
      { name: 'Hollow Knight', hours: 156 },
    ],
  },
  reading: {
    type: 'reading',
    title: 'Reading Progress',
    booksRead: 8,
    booksGoal: 24,
    currentBook: 'Designing Data-Intensive Applications',
    currentProgress: 67,
    pagesRead: 2340,
    animeWatched: 42,
    animeGoal: 50,
  },
  learning: {
    type: 'learning',
    title: 'Currently Learning',
    streakDays: 23,
    topics: [
      { name: 'Rust', progress: 45 },
      { name: 'System Design', progress: 72 },
      { name: 'Machine Learning', progress: 28 },
    ],
  },
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      className={`btn-copy ${copied ? 'btn-copy--copied' : ''}`}
      onClick={handleCopy}
      aria-label={copied ? 'Copied!' : 'Copy to clipboard'}
    >
      {copied ? '✓ Copied' : 'Copy'}
    </button>
  );
}

// ── FORM COMPONENTS ──

function Input({ label, type = 'text', value, onChange, placeholder }: any) {
  return (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <input
        className="input-field"
        type={type}
        value={value ?? ''}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

export default function CardConfigurator() {
  const [config, setConfig] = useState<CardConfig>({
    type: 'gym',
    theme: 'default',
    data: DEFAULT_DATA.gym,
  });
  
  const [isLoading, setIsLoading] = useState(false);

  const setType = (type: CardType) => {
    setConfig({ ...config, type, data: DEFAULT_DATA[type] });
  };

  const setTheme = (theme: ThemeName) => {
    setConfig({ ...config, theme });
  };

  const updateData = (key: string, value: any) => {
    setConfig((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        [key]: value,
      },
    }));
  };

  const [baseUrl, setBaseUrl] = useState('https://your-domain.vercel.app');

  // Grab the actual deployed domain so the embeds work out of the box
  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const previewUrl = useMemo(() => {
    const jsonStr = JSON.stringify(config.data);
    const bytes = new TextEncoder().encode(jsonStr);
    const base64Data = btoa(String.fromCodePoint(...bytes));
    return `/api/card/${config.type}?theme=${config.theme}&data=${encodeURIComponent(base64Data)}`;
  }, [config]);

  useEffect(() => {
    setIsLoading(true);
  }, [previewUrl]);

  const embedMarkdown = `![${CARD_TYPE_INFO[config.type].label}](${baseUrl}${previewUrl})`;
  const embedHtml = `<img src="${baseUrl}${previewUrl}" alt="${CARD_TYPE_INFO[config.type].label}" />`;

  return (
    <div className="configurator">
      {/* Step 1: Card Type */}
      <div className="config-section">
        <h3 className="config-heading">
          <span className="config-step">1</span>
          Pick a card
        </h3>
        <div className="card-type-grid">
          {(Object.entries(CARD_TYPE_INFO) as [CardType, typeof CARD_TYPE_INFO[CardType]][]).map(
            ([type, info]) => (
              <button
                key={type}
                className={`card-type-btn ${config.type === type ? 'card-type-btn--active' : ''}`}
                onClick={() => setType(type)}
                aria-pressed={config.type === type}
              >
                <span className="card-type-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" dangerouslySetInnerHTML={{ __html: info.icon }} />
                </span>
                <span className="card-type-label">{info.label}</span>
                <span className="card-type-desc">{info.description}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Step 2: Theme */}
      <div className="config-section">
        <h3 className="config-heading">
          <span className="config-step">2</span>
          Choose a theme
        </h3>
        <div className="theme-grid">
          {(Object.entries(THEMES) as [ThemeName, typeof THEMES[ThemeName]][]).map(
            ([name, info]) => (
              <button
                key={name}
                className={`theme-btn ${config.theme === name ? 'theme-btn--active' : ''}`}
                onClick={() => setTheme(name)}
                aria-pressed={config.theme === name}
              >
                <span
                  className="theme-swatch"
                  style={{
                    background: info.swatch,
                    border: '1px solid var(--color-border)',
                  }}
                  aria-hidden="true"
                />
                <span className="theme-label">{info.label}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Step 3: Enter Data */}
      <div className="config-section">
        <h3 className="config-heading">
          <span className="config-step">3</span>
          Enter your data
        </h3>
        <div className="data-form">
          {config.type === 'gym' && (
            <div className="form-grid">
              <Input label="Card Title" value={config.data.title} onChange={(e: any) => updateData('title', e.target.value)} />
              <Input label="Current Streak (Days)" type="number" value={config.data.currentStreak} onChange={(e: any) => updateData('currentStreak', parseInt(e.target.value) || 0)} />
              <Input label="Longest Streak" type="number" value={config.data.longestStreak} onChange={(e: any) => updateData('longestStreak', parseInt(e.target.value) || 0)} />
              <Input label="Total Workouts" type="number" value={config.data.totalWorkouts} onChange={(e: any) => updateData('totalWorkouts', parseInt(e.target.value) || 0)} />
              <Input label="Last Workout" value={config.data.lastWorkout} onChange={(e: any) => updateData('lastWorkout', e.target.value)} />
              <Input label="Weekly Goal" type="number" value={config.data.weeklyGoal} onChange={(e: any) => updateData('weeklyGoal', parseInt(e.target.value) || 0)} />
              <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                <label className="input-label">Weekly Progress (Mon-Sun)</label>
                <div className="checkbox-grid">
                  {config.data.weeklyProgress?.map((checked: boolean, i: number) => (
                    <label key={i} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          const arr = [...config.data.weeklyProgress];
                          arr[i] = e.target.checked;
                          updateData('weeklyProgress', arr);
                        }}
                      />
                      {['M','T','W','T','F','S','S'][i]}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {config.type === 'gaming' && (
            <div className="form-grid">
              <Input label="Card Title" value={config.data.title} onChange={(e: any) => updateData('title', e.target.value)} />
              <Input label="Total Hours" type="number" value={config.data.totalHours} onChange={(e: any) => updateData('totalHours', parseInt(e.target.value) || 0)} />
              <Input label="Current Game" value={config.data.currentGame} onChange={(e: any) => updateData('currentGame', e.target.value)} />
              <Input label="Current Game Hours" type="number" value={config.data.currentGameHours} onChange={(e: any) => updateData('currentGameHours', parseFloat(e.target.value) || 0)} />
              <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                <label className="input-label">Top Games</label>
                {config.data.topGames?.map((game: any, i: number) => (
                  <div key={i} className="array-row">
                    <input className="input-field" value={game.name} onChange={(e) => {
                      const arr = [...config.data.topGames];
                      arr[i].name = e.target.value;
                      updateData('topGames', arr);
                    }} placeholder="Game Name" />
                    <input className="input-field array-num" type="number" value={game.hours} onChange={(e) => {
                      const arr = [...config.data.topGames];
                      arr[i].hours = parseInt(e.target.value) || 0;
                      updateData('topGames', arr);
                    }} placeholder="Hours" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {config.type === 'reading' && (
            <div className="form-grid">
              <Input label="Card Title" value={config.data.title} onChange={(e: any) => updateData('title', e.target.value)} />
              <Input label="Books Read" type="number" value={config.data.booksRead} onChange={(e: any) => updateData('booksRead', parseInt(e.target.value) || 0)} />
              <Input label="Books Goal" type="number" value={config.data.booksGoal} onChange={(e: any) => updateData('booksGoal', parseInt(e.target.value) || 0)} />
              <Input label="Pages Read" type="number" value={config.data.pagesRead} onChange={(e: any) => updateData('pagesRead', parseInt(e.target.value) || 0)} />
              <Input label="Currently Reading" value={config.data.currentBook} onChange={(e: any) => updateData('currentBook', e.target.value)} />
              <Input label="Current Book Progress %" type="number" value={config.data.currentProgress} onChange={(e: any) => updateData('currentProgress', parseInt(e.target.value) || 0)} />
              <Input label="Anime Watched" type="number" value={config.data.animeWatched} onChange={(e: any) => updateData('animeWatched', parseInt(e.target.value) || 0)} />
              <Input label="Anime Goal" type="number" value={config.data.animeGoal} onChange={(e: any) => updateData('animeGoal', parseInt(e.target.value) || 0)} />
            </div>
          )}

          {config.type === 'learning' && (
            <div className="form-grid">
              <Input label="Card Title" value={config.data.title} onChange={(e: any) => updateData('title', e.target.value)} />
              <Input label="Streak (Days)" type="number" value={config.data.streakDays} onChange={(e: any) => updateData('streakDays', parseInt(e.target.value) || 0)} />
              <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                <label className="input-label">Topics</label>
                {config.data.topics?.map((topic: any, i: number) => (
                  <div key={i} className="array-row">
                    <input className="input-field" value={topic.name} onChange={(e) => {
                      const arr = [...config.data.topics];
                      arr[i].name = e.target.value;
                      updateData('topics', arr);
                    }} placeholder="Topic (e.g. React)" />
                    <input className="input-field array-num" type="number" value={topic.progress} onChange={(e) => {
                      const arr = [...config.data.topics];
                      arr[i].progress = parseInt(e.target.value) || 0;
                      updateData('topics', arr);
                    }} placeholder="Progress %" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Step 4: Live Preview */}
      <div className="config-section">
        <h3 className="config-heading">
          <span className="config-step">4</span>
          Preview
        </h3>
        <div className="preview-container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt={`${CARD_TYPE_INFO[config.type].label} card preview`}
            className={`preview-image ${isLoading ? 'preview-image--loading' : ''}`}
            width={340}
            onLoad={() => setIsLoading(false)}
          />
        </div>
      </div>

      {/* Step 5: Embed Code */}
      <div className="config-section">
        <h3 className="config-heading">
          <span className="config-step">5</span>
          Add to your README
        </h3>
        <div className="embed-block">
          <div className="embed-header">
            <span className="embed-label">Markdown</span>
            <CopyButton text={embedMarkdown} />
          </div>
          <pre className="embed-code">
            <code>{embedMarkdown}</code>
          </pre>
        </div>
        <div className="embed-block">
          <div className="embed-header">
            <span className="embed-label">HTML</span>
            <CopyButton text={embedHtml} />
          </div>
          <pre className="embed-code">
            <code>{embedHtml}</code>
          </pre>
        </div>
      </div>

      <style>{`
        .configurator {
          display: flex;
          flex-direction: column;
          gap: var(--space-3xl);
        }

        .config-section {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .config-heading {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: var(--text-xl);
        }

        .config-step {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          background: var(--color-accent);
          color: white;
          font-family: var(--font-mono);
          font-size: var(--text-xs);
          font-weight: 600;
          border-radius: var(--radius-pill);
          flex-shrink: 0;
        }

        /* Forms */
        .data-form {
          background: var(--color-paper);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--space-lg);
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-2xs);
        }

        .input-label {
          font-size: var(--text-xs);
          font-weight: 600;
          color: var(--color-ink-2);
          text-transform: uppercase;
          letter-spacing: var(--tracking-wide);
        }

        .input-field {
          width: 100%;
          background: var(--color-paper-2);
          border: 1px solid var(--color-border);
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-md);
          font-family: var(--font-sans);
          font-size: var(--text-sm);
          color: var(--color-ink);
          transition: border-color var(--dur-fast), background var(--dur-fast);
        }

        .input-field:focus {
          outline: none;
          border-color: var(--color-accent);
          background: var(--color-paper);
          box-shadow: 0 0 0 3px var(--color-accent-subtle);
        }

        .array-row {
          display: flex;
          gap: var(--space-sm);
          margin-bottom: var(--space-xs);
        }

        .array-num {
          width: 80px;
        }

        .checkbox-grid {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: var(--space-2xs);
          font-size: var(--text-sm);
          color: var(--color-ink);
          cursor: pointer;
        }

        .card-type-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
          gap: var(--space-sm);
        }

        @media (max-width: 768px) {
          .card-type-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 414px) {
          .card-type-grid {
            grid-template-columns: 1fr;
          }
        }

        .card-type-btn {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: var(--space-2xs);
          padding: var(--space-md);
          background: var(--color-paper);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          cursor: pointer;
          text-align: left;
          transition:
            border-color var(--dur-fast) var(--ease-out),
            background var(--dur-fast) var(--ease-out);
        }

        .card-type-btn:hover {
          border-color: var(--color-border-strong);
          background: var(--color-paper-2);
        }

        .card-type-btn--active {
          border-color: var(--color-accent);
          background: var(--color-accent-subtle);
        }

        .card-type-btn:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }

        .card-type-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-ink-3);
          transition: color var(--dur-fast) var(--ease-out);
        }

        .card-type-btn:hover .card-type-icon {
          color: var(--color-ink);
        }

        .card-type-btn--active .card-type-icon {
          color: var(--color-accent);
        }

        .card-type-label {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: var(--text-sm);
          color: var(--color-ink);
        }

        .card-type-desc {
          font-size: var(--text-xs);
          color: var(--color-ink-3);
          line-height: var(--leading-snug);
        }

        .theme-grid {
          display: flex;
          gap: var(--space-sm);
          flex-wrap: wrap;
        }

        .theme-btn {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          padding: 0.375rem 0.75rem;
          background: var(--color-paper);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-pill);
          cursor: pointer;
          transition:
            border-color var(--dur-fast) var(--ease-out),
            background var(--dur-fast) var(--ease-out);
        }

        .theme-btn:hover {
          border-color: var(--color-border-strong);
        }

        .theme-btn--active {
          border-color: var(--color-accent);
          background: var(--color-accent-subtle);
        }

        .theme-btn:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }

        .theme-swatch {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .theme-label {
          font-size: var(--text-xs);
          font-weight: 500;
          color: var(--color-ink);
        }

        .preview-container {
          display: flex;
          justify-content: center;
          padding: var(--space-2xl);
          background: var(--color-paper-2);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
        }

        .preview-image {
          max-width: 100%;
          height: auto;
          border-radius: var(--radius-md);
          transition: opacity var(--dur-normal) var(--ease-out), filter var(--dur-normal) var(--ease-out);
          will-change: opacity, filter;
        }

        .preview-image--loading {
          opacity: 0.5;
          filter: blur(2px);
        }

        .embed-block {
          background: var(--color-paper-2);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .embed-block + .embed-block {
          margin-top: var(--space-sm);
        }

        .embed-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-xs) var(--space-md);
          border-bottom: var(--rule-hairline);
        }

        .embed-label {
          font-family: var(--font-mono);
          font-size: var(--text-xs);
          color: var(--color-ink-3);
          font-weight: 500;
        }

        .embed-code {
          margin: 0;
          padding: var(--space-md);
          background: transparent;
          border-radius: 0;
          font-size: var(--text-xs);
          overflow-x: auto;
          white-space: pre-wrap;
          word-break: break-all;
        }

        .embed-code code {
          background: transparent;
          padding: 0;
          color: var(--color-ink);
        }

        .btn-copy {
          font-family: var(--font-mono);
          font-size: var(--text-xs);
          padding: 0.25rem 0.625rem;
          background: var(--color-paper);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          color: var(--color-ink-2);
          cursor: pointer;
          transition:
            background var(--dur-fast) var(--ease-out),
            color var(--dur-fast) var(--ease-out);
        }

        .btn-copy:hover {
          background: var(--color-paper-3);
        }

        .btn-copy--copied {
          background: var(--color-success);
          color: white;
          border-color: var(--color-success);
        }

        .btn-copy:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
}
