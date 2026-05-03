import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-cinematic">
      <video 
        className="hero-video-bg" 
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="/video/background.mp4" type="video/mp4" />
      </video>
      <div className="container hero-grid">
        <div className="hero-visual">
          <img src="/src/assets/patch-logo.png" alt="FC 26 Patch" className="hero-character-img" />
        </div>

        <div className="hero-content">
          <div className="tech-code">FC26-WC-EXP-700025-011</div>
          
          <div className="massive-title">
            <h1 className="title-top">EXPAND</h1>
            <div className="title-line"></div>
            <h1 className="title-bottom">YOUR GAME</h1>
          </div>

          <p className="hero-desc">
            Embrace the ultimate experience of an improvised modern-day World Cup format and take down your rivals on the global stage.
          </p>

          <div className="trailer-module">
            <div className="trailer-thumbnail">
              <div className="play-btn">▶</div>
              <div className="trailer-label">V1.0 LAUNCH TRAILER</div>
            </div>
            <a href="#gallery" className="btn-solid cyan-btn" style={{display: 'block', width: '100%'}}>WATCH FOOTAGE</a>
          </div>
        </div>
      </div>
    </section>
  );
}