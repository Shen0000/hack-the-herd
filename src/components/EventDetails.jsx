function EventDetails() {
  return (
    <section id="details" className="section">
      <div className="container arcade-panel">
        <span className="section-label">STAGE 02 — MAP</span>
        <h2>When &amp; where</h2>
        <p className="section-intro">
          Your mission briefing — dates and logistics for the main quest.
        </p>
        <div className="details-grid">
          <div className="detail-card">
            <span className="detail-icon" aria-hidden="true">
              📅
            </span>
            <strong>Date</strong>
            <span>Sept 26–27, 2026</span>
          </div>
          <div className="detail-card">
            <span className="detail-icon" aria-hidden="true">
              📍
            </span>
            <strong>Location</strong>
            <span>Amherst, MA</span>
          </div>
          <div className="detail-card">
            <span className="detail-icon" aria-hidden="true">
              ⏱
            </span>
            <strong>Duration</strong>
            <span>24 hours</span>
          </div>
        </div>
        <p className="details-note">* Details may change — check back for updates.</p>
      </div>
    </section>
  )
}

export default EventDetails
