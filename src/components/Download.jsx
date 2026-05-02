import './Download.css';

export default function Download() {
  return (
    <section className="download-cinematic" id="download">
      <div className="container">
        <div className="warning-banner">
          <span className="warning-icon">⚠</span> 
          <span>CLEAN INSTALL MANDATORY BEFORE DEPLOYMENT.</span>
        </div>

        <h2 className="section-title">DEPLOYMENT <span className="gold-text">HUB</span></h2>
        
        <div className="download-split">
          <div className="dl-block cyan-block">
            <div className="block-header">
              <h3>ROSTER LITE</h3>
              <span className="version-tag">V1.0</span>
            </div>
            <p>Database updates and national rosters. No HD kits included.</p>
            <div className="file-meta">120MB // .DB // REQ: NONE</div>
            <a href="#" className="btn-solid cyan-btn">DOWNLOAD</a>
          </div>

          <div className="dl-block gold-block">
            <div className="block-header">
              <h3>FULL EXPANSION</h3>
              <span className="version-tag">V1.0</span>
            </div>
            <p>The definitive experience. 4K Kits, Stadium Ambience, and Full Database.</p>
            <div className="file-meta">4.2GB // .ZIP // REQ: 5GB FREE</div>
            <a href="#" className="btn-solid gold-btn">DOWNLOAD</a>
          </div>
        </div>
      </div>
    </section>
  );
}