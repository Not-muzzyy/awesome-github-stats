/**
 * Landing Page — Workbench Macrostructure
 *
 * The generator page IS a guided tour of the cards in action.
 * Hero: bold headline + inline code snippet showing the embed pattern.
 * Below: interactive configurator with live card previews.
 * Below that: all 4 card demo gallery, then setup instructions.
 */
import CardConfigurator from "@/components/card-configurator";
import BadgeGallery from "@/components/badge-gallery";

export default function Home() {
  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Your life outside code,
              <br />
              <span className="hero-accent">on your GitHub profile.</span>
            </h1>
            <p className="hero-lede">
              Embeddable SVG cards for gym streaks, gaming hours, and reading
              progress, plus an arsenal of 80+ dynamic Octicon badges — perfectly matching the clean visual
              language devs already trust.
            </p>
            <div className="hero-cta">
              <a href="#generator" className="btn btn-primary">
                Generate your card
              </a>
              <a href="#badges" className="btn btn-secondary">
                Browse Badges
              </a>
              <a href="#gallery" className="btn btn-secondary">
                See examples
              </a>
            </div>
            
            <a href="https://github.com/Not-muzzyy/awesome-github-stats" target="_blank" rel="noopener noreferrer" className="hero-star-banner">
              <span className="hero-star-icon">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
                  <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"></path>
                </svg>
              </span>
              <span className="hero-star-text">Proudly open source. <strong>Star us on GitHub</strong></span>
              <span className="hero-star-arrow">→</span>
            </a>
            <div className="hero-code">
              <code>
                <span className="code-muted">![</span>Gym Streak
                <span className="code-muted">](</span>
                <span className="code-accent">
                  https://dont-copy-this/api/card/gym
                </span>
                <span className="code-muted">)</span>
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* Card Gallery */}
      <section className="gallery" id="gallery">
        <div className="container">
          <h2 className="section-title">Four cards, one embed</h2>
          <p className="section-lede">
            Pick a category. Fill in your data. Paste the URL. Done.
          </p>
          <div className="gallery-grid">
            {/* eslint-disable @next/next/no-img-element */}
            <div className="gallery-card">
              <img
                src="/api/card/gym"
                alt="Gym Streak card demo"
                width={340}
                loading="lazy"
              />
            </div>
            <div className="gallery-card">
              <img
                src="/api/card/gaming"
                alt="Gaming Stats card demo"
                width={340}
                loading="lazy"
              />
            </div>
            <div className="gallery-card">
              <img
                src="/api/card/reading"
                alt="Reading Progress card demo"
                width={340}
                loading="lazy"
              />
            </div>
            <div className="gallery-card">
              <img
                src="/api/card/learning"
                alt="Currently Learning card demo"
                width={340}
                loading="lazy"
              />
            </div>
            {/* eslint-enable @next/next/no-img-element */}
          </div>
        </div>
      </section>

      {/* Generator */}
      <section className="generator" id="generator">
        <div className="container">
          <h2 className="section-title">Build your card</h2>
          <p className="section-lede">
            Configure, preview, and copy. Takes thirty seconds.
          </p>
          <CardConfigurator />
        </div>
      </section>

      {/* How it works */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <h2 className="section-title">How it works</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Create your data file</h3>
              <p className="step-desc">
                Add a <code>life-stats.json</code> to your repo with your gym,
                gaming, reading, or learning data.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Generate your card URL</h3>
              <p className="step-desc">
                Use the configurator above or construct the URL manually. Each
                card type has its own endpoint.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Paste into your README</h3>
              <p className="step-desc">
                Drop the Markdown embed into your GitHub profile README. The
                card renders as an image — no JavaScript, no iframes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Themes showcase */}
      <section className="themes-section" id="themes">
        <div className="container">
          <h2 className="section-title">Five polished themes</h2>
          <p className="section-lede">
            Match your profile&apos;s vibe. Dark mode, terminal green, warm
            coral, electric cobalt, or classic light.
          </p>
          <div className="themes-row">
            {/* eslint-disable @next/next/no-img-element */}
            {['default', 'dark', 'cobalt', 'terminal', 'warm'].map(
              (theme) => (
                <div key={theme} className="theme-preview-card">
                  <img
                    src={`/api/card/learning?theme=${theme}`}
                    alt={`${theme} theme preview`}
                    width={340}
                    loading="lazy"
                  />
                  <span className="theme-preview-label">{theme}</span>
                </div>
              )
            )}
            {/* eslint-enable @next/next/no-img-element */}
          </div>
        </div>
      </section>

      {/* Badges Gallery */}
      <section className="badges-section" id="badges">
        <div className="container">
          <h2 className="section-title">80+ Octicon Badges</h2>
          <p className="section-lede">
            Click any badge below to instantly copy its markdown for your README.
          </p>
          <BadgeGallery />
        </div>
      </section>

      <style>{`
        .page {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        /* ── Hero ── */
        .hero {
          padding: var(--space-5xl) 0 var(--space-4xl);
        }

        .hero-content {
          max-width: 680px;
        }

        .hero-title {
          font-size: var(--text-display);
          font-weight: 700;
          line-height: var(--leading-tight);
          letter-spacing: var(--tracking-tight);
          margin-bottom: var(--space-lg);
        }

        .hero-accent {
          color: var(--color-accent);
        }

        .hero-lede {
          font-size: var(--text-xl);
          color: var(--color-ink-2);
          line-height: var(--leading-normal);
          margin-bottom: var(--space-xl);
          max-width: 560px;
        }

        .hero-cta {
          display: flex;
          gap: var(--space-sm);
          margin-bottom: var(--space-xl);
          flex-wrap: wrap;
        }

        .hero-star-banner {
          display: inline-flex;
          align-items: center;
          gap: var(--space-sm);
          padding: 6px 12px 6px 6px;
          border-radius: var(--radius-pill);
          background: oklch(from var(--color-accent) l c h / 0.1);
          border: 1px solid oklch(from var(--color-accent) l c h / 0.2);
          color: var(--color-ink);
          font-size: var(--text-sm);
          text-decoration: none;
          margin-bottom: var(--space-2xl);
          transition: all var(--dur-normal) ease;
        }

        .hero-star-banner:hover {
          background: oklch(from var(--color-accent) l c h / 0.15);
          border-color: oklch(from var(--color-accent) l c h / 0.3);
          transform: translateY(-1px);
        }

        .hero-star-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--color-accent);
          color: #fff;
          animation: pulse-glow 2s infinite alternate;
        }

        .hero-star-banner:hover .hero-star-icon svg {
          animation: star-spin 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .hero-star-text strong {
          font-weight: 600;
        }

        .hero-star-arrow {
          color: var(--color-accent);
          transition: transform var(--dur-fast);
        }

        .hero-star-banner:hover .hero-star-arrow {
          transform: translateX(3px);
        }

        @keyframes pulse-glow {
          0% { box-shadow: 0 0 0 0 oklch(from var(--color-accent) l c h / 0.4); }
          100% { box-shadow: 0 0 0 6px oklch(from var(--color-accent) l c h / 0); }
        }

        @keyframes star-spin {
          0% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.2) rotate(18deg); }
          100% { transform: scale(1) rotate(72deg); }
        }

        .hero-code {
          display: inline-block;
          padding: var(--space-sm) var(--space-lg);
          background: var(--color-ink);
          border-radius: var(--radius-lg);
          font-family: var(--font-mono);
          font-size: var(--text-sm);
        }

        .hero-code code {
          background: none;
          padding: 0;
          color: var(--color-paper);
        }

        .code-muted {
          opacity: 0.4;
        }

        .code-accent {
          color: oklch(70% 0.15 245);
        }

        /* ── Sections ── */
        .gallery,
        .generator,
        .how-it-works,
        .themes-section,
        .badges-section {
          padding: var(--space-4xl) 0;
        }

        .gallery,
        .badges-section {
          background: var(--color-paper-2);
        }

        .section-title {
          font-size: var(--text-display-s);
          margin-bottom: var(--space-xs);
        }

        .section-lede {
          font-size: var(--text-xl);
          color: var(--color-ink-2);
          margin-bottom: var(--space-2xl);
        }

        /* ── Gallery Grid ── */
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--space-xl);
        }

        .gallery-card {
          display: flex;
          justify-content: center;
        }

        .gallery-card img {
          max-width: 100%;
          height: auto;
          border-radius: var(--radius-md);
        }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }
        }

        /* ── Steps ── */
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--space-xl);
        }

        @media (max-width: 768px) {
          .steps-grid {
            grid-template-columns: 1fr;
          }
        }

        .step-card {
          padding: var(--space-xl);
          background: var(--color-paper-2);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
        }

        .step-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: var(--color-accent);
          color: white;
          font-family: var(--font-mono);
          font-size: var(--text-sm);
          font-weight: 600;
          border-radius: var(--radius-pill);
          margin-bottom: var(--space-md);
        }

        .step-title {
          font-size: var(--text-xl);
          margin-bottom: var(--space-xs);
          letter-spacing: var(--tracking-tight);
        }

        .step-desc {
          font-size: var(--text-sm);
          color: var(--color-ink-2);
          line-height: var(--leading-normal);
        }

        /* ── Themes row ── */
        .themes-row {
          display: flex;
          gap: var(--space-lg);
          overflow-x: auto;
          padding-bottom: var(--space-md);
          scroll-snap-type: x mandatory;
        }

        .theme-preview-card {
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-xs);
          scroll-snap-align: start;
        }

        .theme-preview-card img {
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
        }

        .theme-preview-label {
          font-family: var(--font-mono);
          font-size: var(--text-xs);
          color: var(--color-ink-3);
          text-transform: capitalize;
        }
      `}</style>
    </div>
  );
}
