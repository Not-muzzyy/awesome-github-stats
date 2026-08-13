/**
 * Landing Page — Workbench Macrostructure
 *
 * The generator page IS a guided tour of the cards in action.
 * Hero: bold headline + inline code snippet showing the embed pattern.
 * Below: interactive configurator with live card previews.
 * Below that: all 4 card demo gallery, then setup instructions.
 */

import CardConfigurator from "@/components/card-configurator";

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
              Embeddable SVG cards for gym streaks, gaming hours, reading
              progress, and what you&apos;re learning — in the same clean visual
              language devs already trust from github-readme-stats.
            </p>
            <div className="hero-cta">
              <a href="#generator" className="btn btn-primary">
                Generate your card
              </a>
              <a href="#gallery" className="btn btn-secondary">
                See examples
              </a>
            </div>
            <div className="hero-code">
              <code>
                <span className="code-muted">![</span>Gym Streak
                <span className="code-muted">](</span>
                <span className="code-accent">
                  https://your-app.vercel.app/api/card/gym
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
          margin-bottom: var(--space-2xl);
          flex-wrap: wrap;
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
        .themes-section {
          padding: var(--space-4xl) 0;
        }

        .gallery {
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
