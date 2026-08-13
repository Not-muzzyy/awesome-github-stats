/**
 * Ft5 Statement Footer
 *
 * A closing line, not a link farm.
 * Wordmark + tagline + GitHub link + tiny copyright.
 */

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner container">
        <div className="footer-statement">
          <span className="footer-logo" aria-hidden="true">⚡</span>
          <p className="footer-tagline">
            Your life outside code, on your GitHub profile.
          </p>
        </div>

        <div className="footer-links">
          <a
            href="https://github.com/Not-muzzyy/awesome-github-stats"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <span className="footer-dot" aria-hidden="true">·</span>
          <a href="/api/card/gym" target="_blank">
            API
          </a>
        </div>

        <p className="footer-copyright">
          MIT License · {new Date().getFullYear()}
        </p>
      </div>

      <style>{`
        .footer {
          margin-top: var(--space-5xl);
          padding: var(--space-3xl) 0 var(--space-xl);
          border-top: var(--rule-hairline);
        }

        .footer-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-md);
          text-align: center;
        }

        .footer-statement {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
        }

        .footer-logo {
          font-size: 1.125rem;
        }

        .footer-tagline {
          font-size: var(--text-sm);
          color: var(--color-ink-3);
          max-width: none;
        }

        .footer-links {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          font-size: var(--text-sm);
        }

        .footer-links a {
          color: var(--color-ink-2);
          text-decoration: none;
          transition: color var(--dur-fast) var(--ease-out);
        }

        .footer-links a:hover {
          color: var(--color-accent);
        }

        .footer-dot {
          color: var(--color-ink-3);
        }

        .footer-copyright {
          font-size: var(--text-xs);
          color: var(--color-ink-3);
          opacity: 0.6;
        }
      `}</style>
    </footer>
  );
}
