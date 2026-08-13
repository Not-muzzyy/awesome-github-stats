'use client';

/**
 * N13 Inline ⌘K-Pill Navigation
 *
 * Developer-native nav: wordmark left, search-pill center-right,
 * GitHub link right. Minimal, functional, modern-minimal genre.
 */

import { useState } from 'react';

export default function Nav() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <nav className="nav" role="navigation" aria-label="Main navigation">
      <div className="nav-inner container">
        <a href="/" className="nav-wordmark" aria-label="Awesome GitHub Stats home">
          <span className="nav-logo" aria-hidden="true">⚡</span>
          <span className="nav-name">Awesome GitHub Stats</span>
        </a>

        <div className="nav-actions">
          <button
            className="nav-search-pill"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search documentation"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <span className="nav-search-text">Search docs</span>
            <kbd className="nav-kbd">⌘K</kbd>
          </button>

          <a
            href="https://github.com"
            className="nav-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on GitHub"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        .nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background: oklch(0% 0 0 / 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: var(--rule-hairline);
        }

        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 56px;
        }

        .nav-wordmark {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          text-decoration: none;
          color: var(--color-ink);
        }

        .nav-logo {
          font-size: 1.25rem;
        }

        .nav-name {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: var(--text-sm);
          letter-spacing: var(--tracking-tight);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }

        .nav-search-pill {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          padding: 0.375rem 0.75rem;
          background: var(--color-paper-2);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-pill);
          color: var(--color-ink-3);
          font-size: var(--text-xs);
          cursor: pointer;
          transition: border-color var(--dur-fast) var(--ease-out);
        }

        .nav-search-pill:hover {
          border-color: var(--color-border-strong);
        }

        .nav-search-pill:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }

        .nav-search-text {
          color: var(--color-ink-3);
        }

        .nav-kbd {
          font-family: var(--font-mono);
          font-size: 10px;
          padding: 1px 5px;
          background: var(--color-paper);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          color: var(--color-ink-3);
        }

        .nav-link {
          display: flex;
          align-items: center;
          color: var(--color-ink-2);
          transition: color var(--dur-fast) var(--ease-out);
        }

        .nav-link:hover {
          color: var(--color-ink);
        }

        @media (max-width: 480px) {
          .nav-search-text {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}
