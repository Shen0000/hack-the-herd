function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#" className="nav-logo">
          <span className="nav-logo-icon" aria-hidden="true">
            ▶
          </span>
          Hack the Herd
        </a>
        <ul className="nav-links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#details">Details</a>
          </li>
          <li>
            <a href="#faq">FAQ</a>
          </li>
        </ul>
        <span className="nav-credits" aria-hidden="true">
          CREDITS ×∞
        </span>
      </div>
    </header>
  )
}

export default Nav
