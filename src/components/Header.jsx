import './Header.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-left">
        <div className="brand">
          <img src="/src/assets/patch-logo.png" alt="FC 26 Patch" className="nav-logo" />
          <span className="brand-text">FC 26 <br/>EXPANSION</span>
        </div>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#media">Media</a>
          <a href="#download">Download</a>
          <a href="#community">Community</a>
        </nav>
      </div>
      
      <div className="header-right">
        <a href="#download" className="btn-nav cyan-btn">GET PATCH</a>
      </div>
    </header>
  );
}