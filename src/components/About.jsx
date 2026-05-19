const POWER_UPS = [
  { icon: '⚡', label: 'SPEED', text: 'Ship fast: 24 hours to build something real.' },
  { icon: '🎮', label: 'CO-OP', text: 'Team up solo or squad up, beginners welcome.' },
  { icon: '🏆', label: 'BONUS', text: 'Prizes, mentors, and bragging rights await.' },
]

function About() {
  return (
    <section id="about" className="section">
      <div className="container arcade-panel">
        <span className="section-label">STAGE 01 — ABOUT</span>
        <h2>What is Hack the Herd?</h2>
        <p className="section-intro">
          Hack the Herd brings hackers from across the world together for a weekend of
          creativity, collaboration, and code. Whether you&apos;re new to
          hackathons or have shipped projects before, there&apos;s a place for
          you in the herd.
        </p>
        <div className="power-ups">
          {POWER_UPS.map((item) => (
            <article key={item.label} className="power-up-card">
              <span className="power-up-icon" aria-hidden="true">
                {item.icon}
              </span>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
