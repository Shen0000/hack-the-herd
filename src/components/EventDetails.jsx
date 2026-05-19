function EventDetails() {
  return (
    <section id="details" className="section">
      <div className="container">
        <span className="section-label">Event details</span>
        <h2>When &amp; where</h2>
        <p className="section-intro">
          Placeholder information for this demo site — final dates and logistics
          will be announced closer to the event.
        </p>
        <div className="details-grid">
          <div className="detail-card">
            <strong>Date</strong>
            <span>September 26-27th, 2026</span>
          </div>
          <div className="detail-card">
            <strong>Location</strong>
            <span>Amherst, MA</span>
          </div>
          <div className="detail-card">
            <strong>Duration</strong>
            <span>24 hours</span>
          </div>
        </div>
        <p className="details-note">* All details are TBD and subject to change.</p>
      </div>
    </section>
  )
}

export default EventDetails
