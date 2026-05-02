import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-cinematic">
      <div className="container footer-layout">
        <div className="footer-brand">
          <img src="/src/assets/patch-logo.png" alt="FC 26 Patch Logo" className="footer-logo" />
        </div>
        <div className="footer-info">
          <div className="footer-links">
            <a href="#">DISCORD</a>
            <a href="#">GITHUB</a>
          </div>
          <p className="copyright">© 2026 FC 26 EXPANSION. NOT AFFILIATED WITH EA SPORTS.</p>
        </div>
      </div>
    </footer>
  );
}