const FAQ_ITEMS = [
  {
    q: 'Who can participate?',
    a: 'Hack the Herd is open to all college students across the world. Additional eligibility details will be posted when registration opens.',
  },
  {
    q: 'Do I need a team?',
    a: 'Teams of up to 4 are encouraged, but you can register solo and find teammates at the event.',
  },
  {
    q: 'Do I need coding experience?',
    a: 'No prior hackathon experience is required. Beginners are welcome — mentors will be available throughout the weekend.',
  },
  {
    q: 'Is there a cost to attend?',
    a: 'No — participation is free for registered students. Meals and swag details will be announced later.',
  },
]

function FAQ() {
  return (
    <section id="faq" className="section">
      <div className="container arcade-panel">
        <span className="section-label">STAGE 03 — HELP</span>
        <h2>FAQ</h2>
        <p className="section-intro">
          Game manual: quick answers while we finalize event details.
        </p>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => (
            <article key={item.q} className="faq-item">
              <span className="faq-num">Q{index + 1}</span>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
