export default function Header() {
  return (
    <header>
      <div className="header-container">
        <div className="logo">
          <span className="logo-icon">🇮🇳</span>
          <span>Indian Play Store</span>
        </div>
        <nav>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/apps">Apps</a></li>
            <li><a href="/#about">About</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
