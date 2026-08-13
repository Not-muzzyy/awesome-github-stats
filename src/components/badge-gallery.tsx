'use client';

import { useState, useEffect } from 'react';
import { BADGES } from '@/lib/badges-data';
import { renderBadgeSvg } from '@/lib/badge-renderer';

export default function BadgeGallery() {
  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);
  const [baseUrl, setBaseUrl] = useState('https://your-domain.vercel.app');
  const [copied, setCopied] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string>('default');

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const getBadgeUrl = (id: string, color: string) => {
    return `${baseUrl}/api/badge/${id}${color !== 'default' ? `?color=${color}` : ''}`;
  };

  const getRelativeBadgeUrl = (id: string, color: string) => {
    return `/api/badge/${id}${color !== 'default' ? `?color=${color}` : ''}`;
  };

  const badge = BADGES.find((b) => b.id === selectedBadge);
  const markdownUrl = badge ? `![${badge.label}](${getBadgeUrl(badge.id, selectedColor)})` : '';
  const htmlUrl = badge ? `<img src="${getBadgeUrl(badge.id, selectedColor)}" alt="${badge.label}" />` : '';

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="badge-gallery-wrapper">
      <div className="badge-color-toolbar">
        <span className="toolbar-label">Badge Color:</span>
        <div className="color-options">
          {['default', 'accent', 'success', 'warning', 'error', 'neutral'].map((color) => (
            <button
              key={color}
              className={`color-btn color-btn--${color} ${selectedColor === color ? 'color-btn--active' : ''}`}
              onClick={() => setSelectedColor(color)}
              aria-label={`Set color to ${color}`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div className="badge-grid">
        {BADGES.map((b) => (
          <button
            key={b.id}
            className="badge-btn"
            onClick={() => {
              setSelectedBadge(b.id);
              setCopied(false);
            }}
            aria-label={`Select ${b.label} badge`}
            dangerouslySetInnerHTML={{ __html: renderBadgeSvg(b.id, 'default', selectedColor) }}
          />
        ))}
      </div>

      {selectedBadge && badge && (
        <div className="badge-modal-overlay" onClick={() => setSelectedBadge(null)}>
          <div className="badge-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h4 className="modal-title">Copy Badge</h4>
              <button className="modal-close" onClick={() => setSelectedBadge(null)}>×</button>
            </div>
            
            <div 
              className="modal-preview" 
              dangerouslySetInnerHTML={{ __html: renderBadgeSvg(badge.id, 'default', selectedColor) }} 
            />

            <div className="embed-block">
              <div className="embed-header">
                <span className="embed-label">Markdown</span>
                <button 
                  className={`btn-copy ${copied ? 'btn-copy--copied' : ''}`}
                  onClick={() => handleCopy(markdownUrl)}
                >
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>
              <pre className="embed-code">
                <code>{markdownUrl}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .badge-color-toolbar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-md);
          margin-bottom: var(--space-xl);
          flex-wrap: wrap;
        }

        .toolbar-label {
          font-family: var(--font-mono);
          font-size: var(--text-xs);
          color: var(--color-ink-2);
          text-transform: uppercase;
        }

        .color-options {
          display: flex;
          gap: var(--space-xs);
          background: var(--color-paper);
          padding: 4px;
          border-radius: var(--radius-pill);
          border: 1px solid var(--color-border);
        }

        .color-btn {
          font-family: var(--font-mono);
          font-size: var(--text-xs);
          padding: 0.25rem 0.75rem;
          border: none;
          background: transparent;
          color: var(--color-ink-2);
          border-radius: var(--radius-pill);
          cursor: pointer;
          transition: background var(--dur-fast), color var(--dur-fast);
          text-transform: capitalize;
        }

        .color-btn:hover {
          color: var(--color-ink);
        }

        .color-btn--active {
          background: var(--color-paper-3);
          color: var(--color-ink);
          font-weight: 600;
        }

        /* Specific colour accents for the buttons */
        .color-btn--accent.color-btn--active { color: var(--color-accent); }
        .color-btn--success.color-btn--active { color: var(--color-success); }
        .color-btn--warning.color-btn--active { color: var(--color-warning); }
        .color-btn--error.color-btn--active { color: var(--color-error); }

        .badge-grid {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
          justify-content: center;
        }

        .badge-btn {
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          border-radius: 14px; /* match SVG rx */
          transition: transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
        }

        .badge-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .badge-btn:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }

        .badge-img {
          display: block;
        }

        .badge-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: var(--space-md);
          animation: fadeIn var(--dur-fast) ease-out;
        }

        .badge-modal {
          background: var(--color-paper);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
          width: 100%;
          max-width: 480px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          animation: slideUp var(--dur-fast) ease-out;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-lg);
        }

        .modal-title {
          font-family: var(--font-display);
          font-size: var(--text-lg);
          font-weight: 600;
          color: var(--color-ink);
          margin: 0;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: var(--color-ink-3);
          font-size: var(--text-2xl);
          cursor: pointer;
          padding: 0;
          line-height: 1;
          transition: color var(--dur-fast);
        }

        .modal-close:hover {
          color: var(--color-ink);
        }

        .modal-preview {
          display: flex;
          justify-content: center;
          padding: var(--space-xl);
          background: var(--color-paper-2);
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
          margin-bottom: var(--space-lg);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        /* Embed code block styles copied from Configurator */
        .embed-block {
          background: var(--color-paper-2);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          overflow: hidden;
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
          transition: background var(--dur-fast), color var(--dur-fast);
        }

        .btn-copy:hover {
          background: var(--color-paper-3);
        }

        .btn-copy--copied {
          background: var(--color-success);
          color: white;
          border-color: var(--color-success);
        }
      `}</style>
    </div>
  );
}
