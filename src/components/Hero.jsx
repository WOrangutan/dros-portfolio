export default function Hero() {
  return (
    <section className="hero">
      <p className="hero-label">
        Computer Scientist · Systems Thinker · Observer of Patterns
      </p>
      <h1 className="hero-title">Dorothea</h1>
      <p className="hero-bio">
        I grew up in Saigon, a city of a thousand colors. In a landscape that
        felt constant and chaotic all at once, I learned to look for the logic
        hidden beneath the noise. Now I build things at the intersection of data
        and human stakes.
      </p>
      <div className="hero-actions">
        <a href="#story" className="hero-cta">
          Read my story
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
        <a href="#projects" className="hero-secondary">See my work</a>
      </div>
    </section>
  );
}