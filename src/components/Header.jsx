function Header() {
  return (
    <header className="header">
      <div className="container navbar">
        <a href="#" className="logo">MySite</a>

        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        <a href="#" className="nav-btn">Get Started</a>
      </div>
    </header>
  )
}

export default Header
