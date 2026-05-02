import './Donate.css';

export default function Donate() {
  return (
    <section className="donate-cinematic" id="community">
      <div className="container donate-grid">
        <div className="donate-text">
          <h2>BACK THE MISSION</h2>
          <p>Keeping 50+ new nations updated requires continuous server funding and research time. Support the deployment.</p>
        </div>
        <div className="donate-actions">
          <button className="support-btn gold">
            <span className="btn-title">PATREON</span>
            <span className="btn-sub">MONTHLY SUPPORT</span>
          </button>
          <button className="support-btn outline">
            <span className="btn-title">PAYPAL</span>
            <span className="btn-sub">ONE-TIME DEPLOYMENT</span>
          </button>
        </div>
      </div>
    </section>
  );
}