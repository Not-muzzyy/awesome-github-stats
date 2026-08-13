'use client';

/**
 * N13 Inline ⌘K-Pill Navigation
 *
 * Developer-native nav: wordmark left, search-pill center-right,
 * GitHub link right. Minimal, functional, modern-minimal genre.
 */

import { useState } from 'react';

export default function Nav() {

  return (
    <nav className="nav" role="navigation" aria-label="Main navigation">
      <div className="nav-inner container">
        <a href="/" className="nav-wordmark" aria-label="Awesome GitHub Stats home">
          <span className="nav-logo" aria-hidden="true">⚡</span>
          <span className="nav-name">Awesome GitHub Stats</span>
        </a>

        <div className="nav-actions">
          <div className="nav-star-callout">
            <a href="https://github.com/Not-muzzyy/awesome-github-stats" target="_blank" rel="noopener noreferrer" className="star-pill">
              <svg className="star-icon" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z"></path>
              </svg>
              <span>Star us</span>
            </a>
          </div>

          <a
            href="https://github.com/Not-muzzyy/awesome-github-stats"
            className="nav-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on GitHub"
          >
            <span className="nav-github-text">Not-Muzzyy</span>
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
          gap: var(--space-md);
        }

        .nav-star-callout {
          display: none;
        }
        
        .star-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: var(--radius-pill);
          background: var(--color-paper-2);
          border: 1px solid var(--color-border);
          color: var(--color-ink-2);
          font-size: var(--text-xs);
          font-weight: 500;
          text-decoration: none;
          transition: all var(--dur-fast);
        }
        
        .star-pill:hover {
          background: var(--color-paper-3);
          color: var(--color-ink);
          border-color: var(--color-ink-3);
        }
        
        .star-pill .star-icon {
          color: oklch(75% 0.15 85); /* gold */
          transition: transform var(--dur-normal) cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .star-pill:hover .star-icon {
          transform: scale(1.2) rotate(15deg);
        }

        @media (min-width: 768px) {
          .nav-star-callout {
            display: block;
          }
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          color: var(--color-ink-2);
          transition: color var(--dur-fast) var(--ease-out);
        }

        .nav-link:hover {
          color: var(--color-ink);
        }
        
        .nav-github-text {
          font-size: var(--text-sm);
          font-weight: 500;
        }

        @media (max-width: 480px) {
          .nav-github-text {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}
