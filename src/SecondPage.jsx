import { NavLink } from 'react-router-dom';

function SecondPage() {
  return (
    <div className="page-shell page-2-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Second page</p>
          <h1>A second sports landing page.</h1>
          <p>
            This page uses the same visual language as the first one, so you can create another experience for a different audience or campaign.
          </p>
          <div className="hero-actions">
            <NavLink to="/" className="btn primary">Back to home</NavLink>
            <a href="#more" className="btn secondary">Explore features</a>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card-inner">
            <p className="eyebrow">Live now</p>
            <h3>Another matchday preview</h3>
            <p>Use this layout as a new landing page for a club, event, or special highlight.</p>
            <div className="score">12 : 08</div>
          </div>
        </div>
      </section>

      <section id="more" className="stats-row">
        <div>
          <strong>2</strong>
          <span>Pages ready</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>Shared styling</span>
        </div>
        <div>
          <strong>24/7</strong>
          <span>Flexible content</span>
        </div>
        <div>
          <strong>1</strong>
          <span>Route to switch</span>
        </div>
      </section>

      <section className="promo-section">
        <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80" alt="Sports action" />
        <div className="promo-content">
          <p className="eyebrow">Template ready</p>
          <h2>Build a fresh page without rewriting the whole design.</h2>
          <p>Only the content changes; the layout, colors, and cards stay consistent.</p>
          <NavLink to="/" className="btn primary">Go to the first page</NavLink>
        </div>
      </section>
    </div>
  );
}

export default SecondPage;
