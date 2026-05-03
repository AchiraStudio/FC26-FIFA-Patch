import './Features.css';

export default function Features() {
  const features = [
    { id: '01', title: 'ALL 212 FIFA NATIONS', desc: 'Seamlessly integrated into the core database with full authentic rosters and custom kits.' },
    { id: '02', title: '64-TEAM FORMAT', desc: 'The true modern World Cup experience from group stages to the global final.' },
    { id: '03', title: 'MORE THAN 9000+ PLAYERS ADDED', desc: 'More players have been added to give a better squad depth for smaller countries' },
    { id: '04', title: '1000+ WONDERKIDS', desc: 'Added 5 wonderkids per country to give a bright future for smaller countries (But with small ovr)' },
  ];

  return (
    <section className="features-cinematic" id="features">
      <div className="container">
        <div className="features-header">
          <h2>THE <span className="cyan-text">GLOBAL</span> STAGE</h2>
          <div className="header-line"></div>
        </div>
        
        <div className="features-list">
          {features.map(f => (
            <div key={f.id} className="feature-block">
              <div className="feature-number">{f.id}</div>
              <div className="feature-content">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}