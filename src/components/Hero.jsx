function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-cabinet arcade-panel">
          <p className="hero-badge blink">▶ INSERT COIN TO PLAY</p>
          <h1 className="hero-title">
            <span className="hero-title-line">Hack the</span>
            <span className="hero-title-main">HERD</span>
          </h1>
          <p className="hero-tagline">
            Amherst College&apos;s student hackathon: build, learn, and connect
            over a weekend of hacking.
          </p>
          <p className="hero-sub blink-slow">PRESS START</p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              target="_blank"
              rel="noreferrer"
              href="https://docs.google.com/forms/d/e/1FAIpQLSeXIbXLOgNINLm6TUU-jQLypqlNgk1X_EbQteLMSFqvaS8Z-w/viewform?usp=sharing&ouid=118046697053867589792"
            >
              Join Waitlist
            </a>
            <a
              className="btn btn-secondary"
              target="_blank"
              rel="noreferrer"
              href="https://hack-the-herd-2026.devpost.com/?preview_token=F9Rt2lP4XPUD%2BfwwRIPWGByCEVZTOT2lam%2FzeNDjow0%3D"
            >
              Devpost
            </a>
            <a href="#about" className="btn btn-secondary">
              How to Play
            </a>
          </div>
          <div className="hero-hud" aria-hidden="true">
            <span>LIVES ♥♥♥</span>
            <span>SCORE 000000</span>
            <span>HI 2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
