function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <span className="hero-badge">Amherst College</span>
        <h1>Hack the Herd</h1>
        <p className="hero-tagline">
          Amherst College&apos;s student hackathon — build, learn, and connect
          over a weekend of hacking.
        </p>
        <div className="hero-actions">
          <a className="btn-primary" target="_blank" href="https://docs.google.com/forms/d/e/1FAIpQLSeXIbXLOgNINLm6TUU-jQLypqlNgk1X_EbQteLMSFqvaS8Z-w/viewform?usp=sharing&ouid=118046697053867589792">
              Join the Waitlist!
          </a>
          <a className="btn-secondary" target="_blank" href="https://hack-the-herd-2026.devpost.com/?preview_token=F9Rt2lP4XPUD%2BfwwRIPWGByCEVZTOT2lam%2FzeNDjow0%3D">
            Devpost
          </a>
          <a href="#about" className="btn-secondary">
            Learn more
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
