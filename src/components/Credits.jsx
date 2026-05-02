import './Credits.css';

export default function Credits() {
  const credits = [
    { role: 'LEAD DEVELOPERS', names: 'PatchDev_Alpha // WCModsLead' },
    { role: 'GRAPHICS & KITS', names: 'RosterArtisan // FCKitHQ' },
    { role: 'DATABASE', names: 'WorldRostersFTW // DataNinjaFC' },
    { role: 'QA & COMMUNITY', names: 'PlayTester01 // ModSupportMod' },
  ];

  return (
    <section className="credits-cinematic">
      <div className="container">
        <h2 className="section-title">THE <span className="cyan-text">SQUAD</span></h2>
        <div className="credits-grid">
          {credits.map((c, idx) => (
            <div key={idx} className="credit-item">
              <h4>{c.role}</h4>
              <p>{c.names}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}