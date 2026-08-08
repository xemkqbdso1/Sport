import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Home', href: 'https://simaoromao.com' },
  { label: 'News', href: '#news' },
  { label: 'Sports', href: '#sports' },
  { label: 'Live', href: '#live' },
  { label: 'Contact', href: '#contact' },
];

const categories = [
  { name: 'Football', icon: '⚽', desc: 'Premier League drama' },
  { name: 'Basketball', icon: '🏀', desc: 'NBA and global clashes' },
  { name: 'Surfing', icon: '🏄', desc: 'Riding the perfect wave' },
  { name: 'Cycling', icon: '🚴', desc: 'Tour de France action' },
  { name: 'Badminton', icon: '🏸', desc: 'Elite court battles' },
];

const featured = [
  {
    id: 1,
    title: 'The national team rises after a stunning victory',
    tag: 'Breaking News',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80',
    excerpt: 'A bold tactical shift helped the squad take control and win by a wide margin.',
    content:
      'The latest campaign has given supporters a reason to believe again. A strong defensive structure, improved pressing, and a confident attacking line combined to turn the match around in the final stretch.',
  },
  {
    id: 2,
    title: 'Young basketball star hits 30 points in a row',
    tag: 'Analysis',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80',
    excerpt: 'The rising star delivered a record-breaking performance under pressure.',
    content:
      'With calm composure and sharp finishing, the young athlete has become one of the most talked-about names in the league. Coaches say the next few weeks will be decisive.',
  },
  {
    id: 3,
    title: 'A new coastal surf spot opens for the season',
    tag: 'Adventure',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    excerpt: 'Perfect waves and a new surf school are drawing athletes from across the region.',
    content:
      'Local organizers say the new beach break is ideal for both beginners and professionals. The surf season is expected to be one of the strongest in years.',
  },
];

const updates = [
  { title: 'Football legend returns as a mentor', detail: 'Fresh advice from a true master of the game.' },
  { title: 'Community sports festival grows fast', detail: 'Thousands of fans and athletes gather across the city.' },
  { title: 'New training center opens its doors', detail: 'Modern facilities and upgraded equipment welcome players.' },
];

const schedule = [
  { time: '19:00', match: 'Chelsea vs Arsenal', league: 'Premier League' },
  { time: '20:30', match: 'Lakers vs Bulls', league: 'NBA' },
  { time: '22:00', match: 'World Surf Cup Final', league: 'Surfing' },
];

const highlightCards = [
  { title: 'Championship mindset', desc: 'Athletes train with focus and discipline every day.' },
  { title: 'Global fan culture', desc: 'Supporters follow every match from every corner of the world.' },
  { title: 'Peak performance', desc: 'New records are set through strength, strategy and passion.' },
];

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedStory, setSelectedStory] = useState(featured[0]);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featured.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setSelectedStory(featured[activeIndex]);
  }, [activeIndex]);

  const handleSelectStory = (index) => {
    setActiveIndex(index);
    setSelectedStory(featured[index]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <div className="page-shell" id="home">
      <header className="topbar">
        <div className="brand">
          <a href="https://simaoromao.com/" className="brand-link">Simaoromao</a>
        </div>
        <button className="menu-toggle" aria-label="Toggle menu">☰</button>
        <nav className="nav-links">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>{item.label}</a>
          ))}
          <NavLink to="/second" className="nav-link">Second Page</NavLink>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Updates every minute</p>
            <h1>Sport never stops.</h1>
            <p>
              Follow the biggest moments, fresh headlines, and top events from football, basketball, surfing, and more.
            </p>
            <div className="hero-actions">
              <a href="#news" className="btn primary">Read latest news</a>
              <a href="#sports" className="btn secondary">Explore sports</a>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-card-inner">
              <p className="eyebrow">Live now</p>
              <h3>Tonight’s showdown</h3>
              <p>Top athletes clash in an international basketball battle.</p>
              <div className="score">88 : 84</div>
            </div>
          </div>
        </section>

        <section className="stats-row">
          <div><strong>120+</strong><span>Teams covered</span></div>
          <div><strong>24/7</strong><span>Live coverage</span></div>
          <div><strong>15</strong><span>Sports categories</span></div>
          <div><strong>4.9</strong><span>Reader rating</span></div>
        </section>

        <section className="highlight-banner">
          <div>
            <p className="eyebrow">Why fans love it</p>
            <h2>Live action, fresh stories, and unforgettable moments.</h2>
          </div>
          <div className="highlight-grid">
            {highlightCards.map((item) => (
              <article key={item.title} className="highlight-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="promo-section">
          <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80" alt="Sports action" />
          <div className="promo-content">
            <p className="eyebrow">Featured moment</p>
            <h2>Watch the game, feel the energy, and stay ahead of every headline.</h2>
            <p>From football to surfing, experience the latest sports stories in one place.</p>
            <a href="#contact" className="btn primary">Join the action</a>
          </div>
        </section>

        <section id="sports" className="section-block">
          <div className="section-heading">
            <h2>Featured sports</h2>
            <a href="#">View all</a>
          </div>
          <div className="category-grid">
            {categories.map((item) => (
              <article key={item.name} className="category-card">
                <div className="category-icon">{item.icon}</div>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="news" className="section-block">
          <div className="section-heading">
            <h2>Latest news</h2>
            <a href="#">Stay updated</a>
          </div>

          <div className="news-slider">
            <div className="slider-main">
              <img src={featured[activeIndex].image} alt={featured[activeIndex].title} />
              <div className="slider-content">
                <span>{featured[activeIndex].tag}</span>
                <h3>{featured[activeIndex].title}</h3>
                <p>{featured[activeIndex].excerpt}</p>
                <div className="slider-actions">
                  <button type="button" className="btn primary" onClick={() => setSelectedStory(featured[activeIndex])}>Read story</button>
                  <div className="slider-nav">
                    <button type="button" onClick={() => handleSelectStory((activeIndex - 1 + featured.length) % featured.length)}>←</button>
                    <button type="button" onClick={() => handleSelectStory((activeIndex + 1) % featured.length)}>→</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="slider-thumbs">
              {featured.map((item, index) => (
                <button key={item.id} type="button" className={`thumb ${index === activeIndex ? 'active' : ''}`} onClick={() => handleSelectStory(index)}>
                  <img src={item.image} alt={item.title} />
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="story-detail">
            <h3>{selectedStory.title}</h3>
            <p>{selectedStory.content}</p>
          </div>
        </section>

        <section className="video-section">
          <div className="video-copy">
            <p className="eyebrow">Highlights</p>
            <h2>Watch the best sports moments in one place.</h2>
            <p>From dramatic finishes to unforgettable comebacks, the action never slows down.</p>
          </div>
          <div className="video-frame">
            <iframe
              src="https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=0"
              title="Sports highlights"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>

        <section className="newsletter-section">
          <div>
            <p className="eyebrow">Stay in the loop</p>
            <h2>Get the latest sports updates every week.</h2>
          </div>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit" className="btn primary">Subscribe</button>
          </form>
          {submitted ? <p className="form-success">Thanks! You are now on the list.</p> : null}
        </section>

        <section id="live" className="section-block">
          <div className="section-heading">
            <h2>Sports pulse</h2>
            <a href="#">Follow now</a>
          </div>
          <div className="update-list">
            {updates.map((item) => (
              <article key={item.title} className="update-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section-block schedule-block">
          <div className="section-heading">
            <h2>Upcoming matches</h2>
            <a href="#">See all fixtures</a>
          </div>
          <div className="schedule-list">
            {schedule.map((item) => (
              <div key={item.match} className="schedule-item">
                <span className="schedule-time">{item.time}</span>
                <div>
                  <h3>{item.match}</h3>
                  <p>{item.league}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Simaoromao © 2026 — Live sports, daily updates, and elite action.</p>
      </footer>
    </div>
  );
}

export default App;
